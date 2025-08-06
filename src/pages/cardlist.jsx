import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Cards } from "./cardsDB";
import { CartContext } from "./CartContext";
import "./card.css";

function Cardlist() {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [favorites, setFavorites] = useState(new Set());
  const [clickedIcons, setClickedIcons] = useState(new Set());
  const [clickedButtons, setClickedButtons] = useState(new Set());

  return (
    <div className="CardList">
      {Cards.map((card) => (
        <div
          key={card.id}
          className="card"
          onClick={() => navigate(`/card/${card.id}`)}
        >
          {/* Yurak */}
          <div className="favorite-icon" onClick={(e) => e.stopPropagation()}>
            <i
              className={`fa fa-heart ${
                favorites.has(card.id) ? "favorited" : ""
              }`}
              onClick={() => {
                setFavorites((prev) => {
                  const updated = new Set(prev);
                  if (updated.has(card.id)) {
                    updated.delete(card.id);
                  } else {
                    updated.add(card.id);
                  }
                  return updated;
                });
              }}
            />
          </div>

          {/* Rasm */}
          <div className="card-images">
            {Array.isArray(card.avatar) ? (
              card.avatar.map((image, index) => (
                <img key={index} src={image} alt={`${card.brand} ${index}`} />
              ))
            ) : (
              <img src={card.avatar} alt={card.brand} />
            )}
          </div>

          {/* Detallar */}
          <div className="card-details">
            <h2>{card.brand}</h2>
            {card.model && <p className="model">{card.model}</p>}
            <p className="price">{card.price}</p>
            <p className="installment" data-tooltip={card.installment}>
              Muddatli to'lov
            </p>
            {card.storage && <p className="storage">{card.storage}</p>}
          </div>

          {/* Icon va button alohida */}
          <div className="card-actions">
            {/* Icon */}
            <div
              className={`icon-btn ${
                clickedIcons.has(card.id) ? "clicked" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation();
                addToCart(card);
                setClickedIcons((prev) => {
                  const updated = new Set(prev);
                  updated.add(card.id);
                  return updated;
                });
                setTimeout(() => {
                  setClickedIcons((prev) => {
                    const updated = new Set(prev);
                    updated.delete(card.id);
                    return updated;
                  });
                }, 1500);
              }}
            >
              🛒
            </div>

            {/* Button */}
            <button
              className={`mudatli-btn ${
                clickedButtons.has(card.id) ? "clicked" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation();
                addToCart(card);
                setClickedButtons((prev) => {
                  const updated = new Set(prev);
                  updated.add(card.id);
                  return updated;
                });
                setTimeout(() => {
                  setClickedButtons((prev) => {
                    const updated = new Set(prev);
                    updated.delete(card.id);
                    return updated;
                  });
                }, 1500);
              }}
            >
              {clickedButtons.has(card.id) ? "✔ Qo‘shildi" : "Muddatli to'lov"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cardlist;
