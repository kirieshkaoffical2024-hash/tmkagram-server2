function GiftShop() {
  const [gifts, setGifts] = useState([]);
  const [balance, setBalance] = useState(0);
  
  const sendGift = (giftId, recipientId) => {
    // 1. Отправить запрос на /gifts/send
    // 2. Если успешно - показать анимацию
    // 3. Обновить баланс
  };
  
  return (
    <div className="gift-shop">
      <div className="balance">Ваши TmkaStars: {balance}</div>
      <div className="gifts-grid">
        {gifts.map(gift => (
          <div key={gift.id} className="gift-item">
            <img src={gift.image} alt={gift.name} />
            <div className="price">{gift.price} ⭐</div>
            <button onClick={() => sendGift(gift.id, друг_id)}>
              Подарить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}