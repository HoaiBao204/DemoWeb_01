import Message from '../models/messageModel.js'
import mongoose from 'mongoose'

const sendAdminMessage = async (req, res) => {
    try {
        const { to, message } = req.body
        const files = req.files || []

        const messages = []

        // Nếu không có ảnh, vẫn gửi tin nhắn văn bản
        if (files.length === 0 && message) {
            const newMessage = new Message({
                fromAdmin: true,
                from: 'admin',
                to: new mongoose.Types.ObjectId(to),
                message,
                image: '',
                read: false
            })

            const saved = await newMessage.save()
            req.app.get('io').to(to).emit('newMessage', saved)
            return res.json({ success: true, messages: [saved] })
        }

        for (const file of files) {
            const newMessage = new Message({
                fromAdmin: true,
                from: 'admin',
                to: new mongoose.Types.ObjectId(to),
                message,
                image: `/uploads/${file.filename}`,
                read: false
            })

            const saved = await newMessage.save()
            req.app.get('io').to(to).emit('newMessage', saved)
            messages.push(saved)
        }

        res.json({ success: true, messages })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export default sendAdminMessage
