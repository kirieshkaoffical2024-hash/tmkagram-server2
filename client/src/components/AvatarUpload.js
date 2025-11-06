function AvatarUpload() {
  const handleFileSelect = (file) => {
    // 1. Показать превью аватарки
    // 2. Отправить файл на /upload/avatar
    // 3. Обновить аватарку в интерфейсе
  };
  
  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileSelect} />
      <img src="текущая_аватарка" alt="Аватар" />
    </div>
  );
}