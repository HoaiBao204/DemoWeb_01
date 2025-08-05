import express from 'express'
import adminAuth from '../middleware/adminAuth.js'
import upload from '../middleware/multer.js'

import {
    getAdminSummary,
    getRevenueByDate,
    getOrderStatusStats,
    getDailyRevenue,
    getTopProducts
} from '../controllers/adminController.js'

import {
    getChatUsers,
    getChatMessages,
    markMessagesRead,
    deleteConversation // ✅ THÊM MỚI
} from '../controllers/chatController.js'

import sendAdminMessage from '../controllers/sendAdminMessage.js'

const router = express.Router()

// ----------- DASHBOARD ---------- ✅ giữ nguyên
router.get('/summary', adminAuth, getAdminSummary)
router.get('/revenue', adminAuth, getRevenueByDate)
router.get('/order-status', adminAuth, getOrderStatusStats)
router.get('/daily-revenue', adminAuth, getDailyRevenue)
router.get('/top-products', adminAuth, getTopProducts)

// ----------- CHAT --------------- ✅ giữ nguyên + thêm chức năng mới
router.get('/chat/users', adminAuth, getChatUsers)
router.get('/chat/messages/:userId', adminAuth, getChatMessages)
router.post('/chat/send', adminAuth, upload.array('images'), sendAdminMessage)
router.patch('/chat/read/:userId', adminAuth, markMessagesRead)
router.delete('/chat/conversation/:userId', adminAuth, deleteConversation) // ✅ API XÓA TOÀN BỘ CUỘC TRÒ CHUYỆN

export default router
