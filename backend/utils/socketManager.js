const { Server } = require('socket.io');
const Notification = require('../models/notificationModel');

let io;

function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: '*', // In production, you should restrict this to your frontend's domain
    },
  });

  io.on('connection', (socket) => {
    console.log('a user connected');

    socket.on('join', (userId) => {
      socket.join(userId);
    });

    socket.on('sendMessage', (message) => {
      io.to(message.recipient).emit('message', message);
    });

    socket.on('disconnect', () => {
      console.log('user disconnected');
    });
  });

  return io;
}

async function createNotification(user, message, link) {
  if (!io) {
    console.error('Socket.io not initialized!');
    return;
  }
  const notification = await Notification.create({ user, message, link });
  io.to(user.toString()).emit('new_notification', notification);
}

module.exports = { initSocket, createNotification };
