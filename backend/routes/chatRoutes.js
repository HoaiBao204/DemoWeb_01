import express from 'express';
import multer from 'multer';
import authUser from '../middleware/auth.js';
import authAdmin from '../middleware/authAdmin.js';
import {
    sendUserMessage,
    getUserMessages,
    getChatUsers,
    getChatMessages,
    sendChatMessage
} from '../controllers/chatController.js';

const router = express.Router();

// ✅ Multer cấu hình để lưu nhiều ảnh vào thư mục uploads/
const upload = multer({ dest: 'uploads/' });

// ===== USER ROUTES ===== ✅ hỗ trợ gửi nhiều ảnh
router.post('/user', authUser, upload.array('images'), sendUserMessage);
router.get('/user', authUser, getUserMessages);

// ===== ADMIN ROUTES ===== ✅ hỗ trợ gửi nhiều ảnh
router.get('/admin/chat/users', authAdmin, getChatUsers);
router.get('/admin/chat/messages/:userId', authAdmin, getChatMessages);
router.post('/admin/chat/send', authAdmin, upload.array('images'), sendChatMessage);

export default router;
