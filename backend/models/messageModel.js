import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    fromAdmin: { type: Boolean, required: true },
    from: { type: mongoose.Schema.Types.Mixed, required: true },
    to: { type: mongoose.Schema.Types.ObjectId, ref: 'user', default: null }, // gửi đến admin thì null
    message: { type: String },
    image: { type: String },
    date: { type: Date, default: Date.now },
    read: { type: Boolean, default: false } // ✅ thêm trường này
});

const Message = mongoose.models.Message || mongoose.model('Message', messageSchema);
export default Message;
