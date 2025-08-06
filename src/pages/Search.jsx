import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Cards } from "./cardsDB.js";
import "./search.css";

function Search() {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");

  // URL query dan q ni olish va inputga qo'yish
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get("q");
    if (q) {
      setSearch(q);
    } else {
      setSearch(""); // query bo'lmasa inputni tozalash
    }
  }, [location.search]);

  // Kartalarni filterlash
  const filteredCards = Cards.filter((item) =>
    item.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="searchPage">
      <input
        type="text"
        className="searchInput"
        placeholder="Brend bo'yicha qidiring..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) =>
          e.key === "Enter" &&
          navigate(`/search?q=${encodeURIComponent(search)}`)
        }
      />

      <div className="CardList1">
        {filteredCards.length === 0 ? (
          <p>Topilmadi...</p>
        ) : (
          filteredCards.map((card) => (
            <div
              key={card.id}
              className="card2"
              onClick={() => navigate(`/card/${card.id}`)}
            >
              <img src={card.avatar} alt={card.brand} />
              <h2>{card.brand}</h2>
              <p>{card.model}</p>
              <p>{card.price}</p>
              <p>{card.storage}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Search;
