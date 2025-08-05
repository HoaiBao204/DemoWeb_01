import Jwt from 'jsonwebtoken';

const adminAuth = async (req, res, next) => {
    try {
        const token = req.headers.token || req.headers.authorization;

        if (!token) {
            return res.json({ success: false, message: "Not Authorized Login Again" });
        }

        const token_decode = Jwt.verify(token, process.env.JWT_SECRET);

        // ✅ kiểm tra role
        if (token_decode.role !== 'admin') {
            return res.json({ success: false, message: "Not Authorized Login Again" });
        }

        req.admin = token_decode;
        next();
    } catch (error) {
        console.log("JWT Admin Error:", error.message);
        res.json({ success: false, message: "Not Authorized Login Again" });
    }
};

export default adminAuth;
