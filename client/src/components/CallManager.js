function CallManager() {
  const startCall = (userId) => {
    // 1. Создать WebRTC соединение
    // 2. Отправить сигнал через Socket.io
    // 3. Открыть окно звонка
  };
  
  const acceptCall = (callId) => {
    // 1. Принять звонок
    // 2. Установить соединение
    // 3. Показать видео потоки
  };
  
  return (
    <div>
      <button onClick={() => startCall(друг_id)}>📞 Позвонить</button>
      <video id="localVideo" autoPlay muted></video>
      <video id="remoteVideo" autoPlay></video>
    </div>
  );
}