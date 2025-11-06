const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Подключение к MongoDB
mongoose.connect('mongodb://localhost:27017/tmkagram', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Модели
const User = require('./models/User');
const Message = require('./models/Message');
const Gift = require('./models/Gift');

// Роуты
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/messages', require('./routes/messages'));
app.use('/api/gifts', require('./routes/gifts'));
app.use('/api/premium', require('./routes/premium'));
app.use('/api/upload', require('./routes/upload'));

// WebSocket соединения
io.on('connection', (socket) => {
  console.log('Пользователь подключился:', socket.id);

  // Присоединение к комнате пользователя
  socket.on('join-user', (userId) => {
    socket.join(userId);
    console.log(`Пользователь ${userId} присоединился к своей комнате`);
  });

  // Отправка сообщения
  socket.on('send-message', async (data) => {
    try {
      const message = new Message({
        sender: data.senderId,
        receiver: data.receiverId,
        text: data.text,
        image: data.image,
        gift: data.gift
      });
      
      await message.save();
      
      // Отправка получателю
      socket.to(data.receiverId).emit('new-message', message);
      
      // Отправка обратно отправителю для подтверждения
      socket.emit('message-sent', message);
      
    } catch (error) {
      socket.emit('message-error', { error: 'Ошибка отправки сообщения' });
    }
  });

  // Система звонков
  socket.on('call-user', (data) => {
    socket.to(data.to).emit('incoming-call', {
      from: data.from,
      username: data.username,
      signal: data.signal
    });
  });

  socket.on('accept-call', (data) => {
    socket.to(data.to).emit('call-accepted', {
      signal: data.signal
    });
  });

  socket.on('reject-call', (data) => {
    socket.to(data.to).emit('call-rejected');
  });

  // Отправка подарка
  socket.on('send-gift', async (data) => {
    try {
      const sender = await User.findById(data.senderId);
      const gift = await Gift.findById(data.giftId);

      if (sender.tmkaStars < gift.price) {
        socket.emit('gift-error', { error: 'Недостаточно TmkaStars' });
        return;
      }

      // Списание звезд
      sender.tmkaStars -= gift.price;
      await sender.save();

      // Отправка уведомления получателю
      socket.to(data.receiverId).emit('receive-gift', {
        gift: gift,
        from: sender.username,
        message: `Вам подарили ${gift.name}!`
      });

      socket.emit('gift-sent', { 
        success: true, 
        newBalance: sender.tmkaStars 
      });

    } catch (error) {
      socket.emit('gift-error', { error: 'Ошибка отправки подарка' });
    }
  });

  socket.on('disconnect', () => {
    console.log('Пользователь отключился:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 TmkaGram сервер запущен на порту ${PORT}`);
});