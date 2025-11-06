function PremiumPage() {
  const features = [
    "🎨 Эксклюзивные темы чатов",
    "🎁 Специальные подарки",
    "⭐ Увеличенный лимит TmkaStars",
    "📹 Групповые видеозвонки",
    "🔐 Приватные чаты"
  ];
  
  return (
    <div className="premium-page">
      <h1>TmkaGram-Premium</h1>
      <div className="features">
        {features.map((feature, index) => (
          <div key={index}>✓ {feature}</div>
        ))}
      </div>
      <button className="premium-button">
        Купить за 299₽/месяц
      </button>
    </div>
  );
}