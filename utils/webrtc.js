// Настройка WebRTC серверов (STUN/TURN)
const iceServers = {
  iceServers: [
    { urls: 'stun:stun.tmkagram.com' },
    // TURN сервер для обхода NAT
  ]
};