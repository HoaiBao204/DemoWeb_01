import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'
import adminRouter from './routes/adminRouter.js'
import chatRoutes from './routes/chatRoutes.js'
import path from 'path'
import { fileURLToPath } from 'url'

// ✅ SOCKET.IO + JWT
import { createServer } from 'http'
import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'

// ✅ ES module hỗ trợ __dirname
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const port = process.env.PORT || 4000

// ✅ Kết nối DB và Cloudinary
connectDB()
connectCloudinary()

// ✅ Middleware cơ bản
app.use(express.json())
app.use(cors())

// ✅ Truy cập thư mục /uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// ✅ API routes
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)
app.use('/api/admin', adminRouter)
app.use('/api/chat', chatRoutes)

app.get('/', (req, res) => {
    res.send("API Working")
})

// ✅ Tạo HTTP Server từ app
const httpServer = createServer(app)

// ✅ Khởi tạo socket.io server
const io = new Server(httpServer, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
})

// ✅ Gắn io vào app để dùng trong controller
app.set('io', io)

// ✅ Lắng nghe socket
io.on('connection', (socket) => {
    console.log('🔌 New socket client connected')

    // ✅ Join room từ phía client (user hoặc admin)
    socket.on('joinUserRoom', (token) => {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            if (decoded.role === 'admin') {
                socket.join('admin')
                console.log('✅ Admin joined room: admin')
            } else {
                const userId = decoded.id
                socket.join(userId.toString())
                console.log(`✅ User joined room: ${userId}`)
            }

        } catch (err) {
            console.error('❌ Invalid socket token:', err.message)
        }
    })
})

// ✅ Khởi động server
httpServer.listen(port, () => {
    console.log(`🚀 Server started on PORT: ${port}`)
})
