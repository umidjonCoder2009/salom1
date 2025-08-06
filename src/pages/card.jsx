import { useParams, useNavigate } from "react-router-dom";
import { Cards } from "../pages/cardsDB";

function Card() {
  const { id } = useParams();
  const navigate = useNavigate();
  const card = Cards.find((c) => c.id === +id);

  if (!card) return <h2>Karta topilmadi</h2>;

  const handleBuy = () => {
    alert(`${card.model} sotib olindi!`);
    navigate("/"); // Bosh sahifaga o'tish
  };

  const handleAddToCart = () => {
    alert(`${card.model} savatchaga qo'shildi!`);
  };

  return (
    <div className="product-page">
      <div className="product-image-section">
        <img
          src={card.avatar || "https://via.placeholder.com/150"} // default tasvir qo'shildi
          alt={card.model}
          className="main-image"
        />
        <div className="additional-images">
          {/* Ko'p rasmli tasvirlar */}
          {card.colors &&
            card.colors.map((color, index) => (
              <img
                key={index}
                src={`https://example.com/${card.model
                  .toLowerCase()
                  .replace(/ /g, "-")}-${color.toLowerCase()}.jpg`}
                alt={`${card.model} ${color}`}
              />
            ))}
        </div>
      </div>

      <div className="product-details">
        <h1>{card.model}</h1>
        <div className="ratings">
          <span>⭐⭐⭐⭐⭐</span> O sharhlar
        </div>
        <div className="price-section">
          <p className="price">
            {card.price ? card.price.toLocaleString() : "Narx mavjud emas"} so'm
          </p>
          <p className="discount-price">
            {card.discountPrice
              ? card.discountPrice.toLocaleString()
              : "Narx mavjud emas"}{" "}
            so'm / 12 oy.
          </p>
        </div>
        <div className="storage-options">
          <p>O'zimi xotira hajmi:</p>
          {card.storageOptions &&
            card.storageOptions.map((option, index) => (
              <button key={index}>{option}</button>
            ))}
        </div>
        <div className="specifications">
          <p>Rangi:</p>
          {card.specifications?.colorVariants?.map((color, index) => (
            <button key={index}>{color}</button>
          ))}
          <p>
            O'chami: {card.specifications?.dimensions || "Ma'lumot mavjud emas"}
          </p>
          <p>Vazi: {card.specifications?.weight || "Ma'lumot mavjud emas"}</p>
          <p>
            Face ID Datchigi: {card.specifications?.faceId ? "Mavjud" : "Yo'q"}
          </p>
          <p>
            Operatsion sistema versiyasi:{" "}
            {card.specifications?.osVersion || "Ma'lumot mavjud emas"}
          </p>
        </div>
        <div className="seller-info">
          <p>{card.seller}</p>
          <p>{card.deliveryTime}</p>
        </div>
        <div className="buttons">
          <button onClick={handleAddToCart}>Savatchaga qo'shish</button>
          <button onClick={handleBuy}>🛒 Sotib olish</button>
          <button>Bir klikda sotib olish</button>
          <button>Bolib tolash</button>
        </div>
      </div>
    </div>
  );
}

export default Card;
