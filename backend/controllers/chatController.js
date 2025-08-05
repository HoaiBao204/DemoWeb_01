import Message from '../models/messageModel.js';
import path from 'path';
import fs from 'fs';
import mongoose from 'mongoose';

// ================= USER SIDE =================
export const sendUserMessage = async (req, res) => {
    try {
        const { message } = req.body;
        const userId = new mongoose.Types.ObjectId(req.user.id);
        const files = req.files || [];
        const messages = [];

        if (files.length === 0 && message) {
            const newMessage = new Message({ fromAdmin: false, from: userId, to: null, message, image: '', read: false });
            const saved = await newMessage.save();
            req.app.get('io').to('admin').emit('newMessage', saved);
            req.app.get('io').to('admin').emit('newUnreadCount', { from: userId.toString() });
            return res.json({ success: true, messages: [saved] });
        }

        for (const file of files) {
            const newMessage = new Message({ fromAdmin: false, from: userId, to: null, message, image: `/uploads/${file.filename}`, read: false });
            const saved = await newMessage.save();
            req.app.get('io').to('admin').emit('newMessage', saved);
            req.app.get('io').to('admin').emit('newUnreadCount', { from: userId.toString() });
            messages.push(saved);
        }

        res.json({ success: true, messages });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
};

export const getUserMessages = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.user.id)

        const messages = await Message.find({
            $or: [
                { fromAdmin: false, from: userId },
                { fromAdmin: true, to: userId }
            ]
        }).sort({ date: 1 })

        res.json({ success: true, messages })
    } catch (err) {
        res.json({ success: false, message: err.message })
    }
}

// ================= ADMIN SIDE =================
export const getChatUsers = async (req, res) => {
    try {
        const users = await Message.aggregate([
            {
                $match: {
                    $or: [
                        { fromAdmin: true },
                        { fromAdmin: false }
                    ]
                }
            },
            {
                $project: {
                    userId: {
                        $cond: [
                            { $eq: ["$fromAdmin", true] }, "$to", "$from"
                        ]
                    }
                }
            },
            { $group: { _id: "$userId" } },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "user"
                }
            },
            { $unwind: "$user" },
            {
                $project: {
                    _id: "$user._id",
                    name: "$user.name",
                    email: "$user.email"
                }
            }
        ])

        const unreadCounts = await Message.aggregate([
            {
                $match: {
                    fromAdmin: false,
                    read: false
                }
            },
            {
                $group: {
                    _id: "$from",
                    count: { $sum: 1 }
                }
            }
        ])

        const countMap = {}
        unreadCounts.forEach(u => {
            countMap[u._id.toString()] = u.count
        })

        const usersWithCounts = users.map(user => ({
            ...user,
            count: countMap[user._id.toString()] || 0
        }))

        res.json({ success: true, users: usersWithCounts })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const getChatMessages = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.params.userId)

        await Message.updateMany(
            { fromAdmin: false, from: userId, read: false },
            { $set: { read: true } }
        )

        const messages = await Message.find({
            $or: [
                { fromAdmin: true, to: userId },
                { fromAdmin: false, from: userId }
            ]
        }).sort({ date: 1 })

        res.json({ success: true, messages })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const sendChatMessage = async (req, res) => {
    try {
        const { to, message } = req.body;
        const files = req.files || [];

        const messages = [];

        if (files.length === 0 && message) {
            const newMsg = new Message({
                fromAdmin: true,
                from: 'admin',
                to: new mongoose.Types.ObjectId(to),
                message,
                image: '',
                read: true
            });

            const saved = await newMsg.save();
            req.app.get('io').to(to).emit('newMessage', saved);
            return res.json({ success: true, messages: [saved] });
        }

        for (const file of files) {
            const newMsg = new Message({
                fromAdmin: true,
                from: 'admin',
                to: new mongoose.Types.ObjectId(to),
                message,
                image: `/uploads/${file.filename}`,
                read: true
            });

            const saved = await newMsg.save();
            req.app.get('io').to(to).emit('newMessage', saved);
            messages.push(saved);
        }

        res.json({ success: true, messages });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

//
// ============ ✅ MỚI: markMessagesRead ============
//
export const markMessagesRead = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.params.userId);

        await Message.updateMany(
            { fromAdmin: false, from: userId, read: false },
            { $set: { read: true } }
        );

        res.json({ success: true, message: 'Marked as read' });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
}

// ✅ MỚI: XÓA TOÀN BỘ CUỘC TRÒ CHUYỆN GIỮA ADMIN VÀ USER
export const deleteConversation = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.params.userId);

        await Message.deleteMany({
            $or: [
                { fromAdmin: true, to: userId },
                { fromAdmin: false, from: userId }
            ]
        });

        res.json({ success: true, message: 'Conversation deleted' });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
}