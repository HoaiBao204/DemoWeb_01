import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import io from 'socket.io-client';

export const backendUrl = "http://localhost:4000";
const socket = io(backendUrl);

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [images, setImages] = useState([]);
    const scrollRef = useRef(null);
    const imageInputRef = useRef(null);

    const fetchMessages = async () => {
        try {
            const res = await axios.get(`${backendUrl}/api/chat/user`, {
                headers: { token: localStorage.getItem('token') },
            });
            if (res.data.success) setMessages(res.data.messages);
        } catch {
            toast.error('Failed to load messages');
        }
    };

    useEffect(() => {
        fetchMessages();
        const token = localStorage.getItem('token');
        socket.emit('joinUserRoom', token);

        socket.on('newMessage', (msg) => {
            setMessages(prev => [...prev, msg]);
        });

        return () => {
            socket.off('newMessage');
        };
    }, []);

    // ✅ Auto scroll to bottom when messages change
    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = async () => {
        if (!input && images.length === 0) return;

        const formData = new FormData();
        formData.append('message', input);
        images.forEach((img) => {
            formData.append('images', img);
        });

        try {
            const res = await axios.post(`${backendUrl}/api/chat/user`, formData, {
                headers: { token: localStorage.getItem('token') },
            });

            if (res.data.success) {
                setMessages(prev => [...prev, ...res.data.messages]);
                setInput('');
                setImages([]);
                if (imageInputRef.current) {
                    imageInputRef.current.value = null;
                }
            }
        } catch {
            toast.error('Failed to send message');
        }
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setImages(prev => [...prev, ...files]);
    };

    const removeImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <div className="flex flex-col h-[80vh] bg-white border rounded shadow max-w-3xl mx-auto mt-8">
            <div className="flex-1 p-4 overflow-y-auto">
                {messages.map((msg, i) => (
                    <div key={i} className={`mb-4 ${msg.fromAdmin ? 'text-left' : 'text-right'}`}>
                        <div className={`inline-block px-3 py-2 rounded-lg max-w-xs break-words ${msg.fromAdmin ? 'bg-gray-200' : 'bg-blue-100'}`}>
                            {msg.message && <div>{msg.message}</div>}
                            {msg.image && (
                                <img
                                    src={`${backendUrl}${msg.image}`}
                                    alt="attachment"
                                    className="mt-2 w-32 rounded"
                                    onError={(e) => e.target.style.display = 'none'}
                                />
                            )}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                            {new Date(msg.date).toLocaleString('vi-VN')}
                        </div>
                    </div>
                ))}
                <div ref={scrollRef}></div> {/* ✅ scroll anchor */}
            </div>

            <div className="p-4 border-t flex flex-col gap-2">
                {images.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                        {images.map((img, idx) => (
                            <div key={idx} className="relative">
                                <img
                                    src={URL.createObjectURL(img)}
                                    alt="preview"
                                    className="w-20 h-20 object-cover rounded"
                                />
                                <button
                                    onClick={() => removeImage(idx)}
                                    className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full px-1"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1 border rounded px-3 py-2"
                        placeholder="Type a message..."
                    />
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        ref={imageInputRef}
                        onChange={handleImageChange}
                        className="border px-2 py-1 rounded"
                    />
                    <button
                        onClick={sendMessage}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Chat;
