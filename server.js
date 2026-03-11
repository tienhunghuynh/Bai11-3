// server.js
const express = require('express');
const mongoose = require('mongoose');
const apiRoutes = require('./routes'); // Import file routes bạn đã tạo

const app = express();
const PORT = 3000;

// Middleware quan trọng: Giúp Express đọc được dữ liệu JSON gửi từ Postman
app.use(express.json());

const mongoURI = 'mongodb+srv://tienhunghuynh:081224%40Hung@caloc.jemeupr.mongodb.net/BaiTapDB?appName=CaLoc';

mongoose.connect(mongoURI)
    .then(() => {
        console.log('✅ Kết nối MongoDB Atlas thành công!');
    })
    .catch((error) => {
        console.error('❌ Lỗi kết nối MongoDB:', error.message);
    });

// Định tuyến cơ bản: Gắn prefix '/api' cho tất cả các route
app.use('/api', apiRoutes);

// Khởi động server
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
});