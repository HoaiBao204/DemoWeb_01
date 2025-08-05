import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
    const token = req.headers.token || req.headers.authorization;

    if (!token) {
        return res.json({ success: false, message: 'Not Authorized. Login Again' });
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: token_decode.id };
        next();
    } catch (error) {
        console.log('JWT Error (User):', error.message);
        res.json({ success: false, message: 'Not Authorized. Login Again' });
    }
};

export default authUser;

// ✅ alias thêm để dùng ở nơi khác nếu cần
export const verifyToken = authUser;

// ✅ bổ sung thêm middleware cho admin (nếu không dùng file adminAuth riêng)
export const authAdmin = (req, res, next) => {
    const token = req.headers.token || req.headers.authorization;

    if (!token) return res.json({ success: false, message: 'Not Authorized' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.adminId = decoded.id;
        next();
    } catch (error) {
        console.log('JWT Error (Admin):', error.message);
        res.json({ success: false, message: 'Admin not authorized' });
    }
};
