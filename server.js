require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());

// Підключення маршрутів
app.use('/api/auth', authRoutes);

// Підключення до БД та запуск сервера
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB підключено');
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`🚀 Сервер запущено на порту ${PORT}`);
        });
    })
    .catch(err => console.error('❌ Помилка підключення до БД:', err));