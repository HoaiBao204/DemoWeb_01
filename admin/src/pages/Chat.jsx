import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import io from 'socket.io-client'

let socket

const Chat = ({ token }) => {
    const [users, setUsers] = useState([])
    const [selectedUser, setSelectedUser] = useState(null)
    const [messages, setMessages] = useState([])
    const [messageText, setMessageText] = useState('')
    const [imageFiles, setImageFiles] = useState([])
    const scrollRef = useRef(null)
    const imageInputRef = useRef(null)

    useEffect(() => {
        if (!token) return

        socket = io(backendUrl)

        socket.emit('joinUserRoom', token)

        socket.off('newMessage').on('newMessage', (msg) => {
            if (msg.to === selectedUser || msg.from === selectedUser) {
                setMessages(prev => [...prev, msg])
            }
        })

        return () => {
            socket.disconnect()
        }
    }, [token, selectedUser])

    useEffect(() => {
        fetchUsers()
    }, [])

    useEffect(() => {
        if (selectedUser) {
            fetchMessages(selectedUser)
            markAsRead(selectedUser)

            // ✅ Scroll xuống cuối sau một chút delay
            setTimeout(() => {
                scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
            }, 300)
        }
    }, [selectedUser])
    // ✅ Auto scroll khi tin nhắn thay đổi
    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const fetchUsers = async () => {
        try {
            const res = await axios.get(`${backendUrl}/api/admin/chat/users`, {
                headers: { token }
            })
            if (res.data.success) setUsers(res.data.users)
        } catch {
            toast.error("Lỗi tải danh sách người dùng")
        }
    }

    const fetchMessages = async (userId) => {
        try {
            const res = await axios.get(`${backendUrl}/api/admin/chat/messages/${userId}`, {
                headers: { token }
            })
            if (res.data.success) setMessages(res.data.messages)
        } catch {
            toast.error("Lỗi tải tin nhắn")
        }
    }

    const markAsRead = async (userId) => {
        try {
            await axios.patch(`${backendUrl}/api/admin/chat/read/${userId}`, {}, {
                headers: { token }
            })
            fetchUsers()
        } catch {
            toast.error("Không thể đánh dấu đã đọc")
        }
    }

    const sendMessage = async () => {
        if (!messageText.trim() && imageFiles.length === 0) return

        const formData = new FormData()
        formData.append('to', selectedUser)
        formData.append('message', messageText)
        imageFiles.forEach(file => formData.append('images', file))

        try {
            const res = await axios.post(`${backendUrl}/api/admin/chat/send`, formData, {
                headers: {
                    token,
                    'Content-Type': 'multipart/form-data'
                }
            })
            if (res.data.success) {
                setMessageText('')
                setImageFiles([])
                if (imageInputRef.current) imageInputRef.current.value = null
                setMessages(prev => [...prev, ...res.data.messages])
            }
        } catch {
            toast.error("Lỗi gửi tin nhắn")
        }
    }

    const deleteConversation = async () => {
        if (!selectedUser) return

        const confirm = window.confirm("Bạn có chắc muốn xóa toàn bộ cuộc trò chuyện?")
        if (!confirm) return

        try {
            const res = await axios.delete(`${backendUrl}/api/admin/chat/conversation/${selectedUser}`, {
                headers: { token }
            })
            if (res.data.success) {
                toast.success("Đã xóa toàn bộ cuộc trò chuyện")
                setMessages([])
                fetchUsers()
            }
        } catch {
            toast.error("Xóa thất bại")
        }
    }

    return (
        <div className="flex h-[80vh] bg-white border rounded shadow">
            <div className="w-1/4 border-r p-4 overflow-y-auto">
                <h2 className="text-lg font-semibold mb-4">Users</h2>
                {users.map(user => (
                    <div key={user._id}
                        className={`p-2 cursor-pointer rounded hover:bg-gray-200 ${selectedUser === user._id ? 'bg-gray-100' : ''}`}
                        onClick={() => setSelectedUser(user._id)}
                    >
                        <span>{user.name || user.email || user._id}</span>
                        {(user.count || 0) > 0 && (
                            <span className="ml-2 text-xs font-bold text-white bg-red-500 rounded-full px-2">
                                {user.count}
                            </span>
                        )}
                    </div>
                ))}
            </div>

            <div className="w-3/4 flex flex-col">
                <div className="flex justify-between items-center px-4 py-2 border-b">
                    <h2 className="text-lg font-semibold">Chat</h2>
                    {selectedUser && (
                        <button
                            onClick={deleteConversation}
                            className="text-sm text-red-600 hover:underline"
                        >
                            Xoá toàn bộ tin nhắn
                        </button>
                    )}
                </div>

                <div className="flex-1 p-4 overflow-y-auto">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`mb-4 ${msg.fromAdmin ? 'text-right' : 'text-left'}`}>
                            <div className={`inline-block px-3 py-2 rounded-lg ${msg.fromAdmin ? 'bg-indigo-100' : 'bg-gray-200'}`}>
                                {msg.message && <div>{msg.message}</div>}
                                {msg.image && (
                                    <img
                                        src={`${backendUrl}${msg.image}`}
                                        alt="attachment"
                                        className="mt-2 max-w-xs rounded"
                                    />
                                )}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                                {new Date(msg.date).toLocaleString('vi-VN')}
                            </div>
                        </div>
                    ))}
                    <div ref={scrollRef}></div>
                </div>

                <div className="p-4 border-t flex flex-col gap-2">
                    {imageFiles.length > 0 && (
                        <div className="flex gap-2 overflow-x-auto">
                            {imageFiles.map((file, idx) => (
                                <div key={idx} className="relative">
                                    <img
                                        src={URL.createObjectURL(file)}
                                        alt="preview"
                                        className="w-24 h-24 object-cover rounded"
                                    />
                                    <button
                                        onClick={() => {
                                            const newFiles = [...imageFiles]
                                            newFiles.splice(idx, 1)
                                            setImageFiles(newFiles)
                                        }}
                                        className="absolute top-0 right-0 text-red-500 bg-white rounded-full w-5 h-5 text-xs"
                                    >✕</button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={messageText}
                            onChange={e => setMessageText(e.target.value)}
                            className="flex-1 border rounded px-3 py-2"
                            placeholder="Nhập tin nhắn..."
                        />
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => {
                                const files = Array.from(e.target.files)
                                if (files.length) {
                                    setImageFiles(prev => [...prev, ...files])
                                }
                            }}
                            ref={imageInputRef}
                            className="w-40"
                        />
                        <button
                            onClick={sendMessage}
                            className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
                        >
                            Gửi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Chat
