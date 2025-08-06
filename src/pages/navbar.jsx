import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import "./Navbar.css";

// 👉 Kategoriyalar ro‘yxati
const categories = [
  {
    name: "Elektronika",
    subCategories: [
      "Smartfonlar",
      "Noutbuklar",
      "Planshetlar",
      "Televizorlar",
      "Smart soatlar",
      "Quloqchinlar",
      "Kameralar",
      "Proektorlar",
    ],
  },
  {
    name: "Maishiy texnika",
    subCategories: [
      "Kir yuvish mashinalari",
      "Muzlatkichlar",
      "Changyutgichlar",
      "Plitalar",
      "Konditsionerlar",
      "Mikroto'lqinli pechlar",
      "Choynaklar",
      "Toasterlar",
    ],
  },
  {
    name: "Go'zallik va salomatlik",
    subCategories: [
      "Soch fenlari",
      "Epilyatorlar",
      "Massaj apparatlari",
      "Shaxsiy parvarish",
      "Elektr tish cho'tkalari",
      "Sartarosh jihozlari",
    ],
  },
  {
    name: "Uy va ofis uchun",
    subCategories: [
      "Mebel",
      "Oshxona anjomlari",
      "Isitgichlar",
      "Chiroqlar",
      "Ofis kreslolari",
      "Kir yuvish vositalari",
    ],
  },
  {
    name: "Sport va hordiq",
    subCategories: [
      "Velosipedlar",
      "Trenajyorlar",
      "Chodirlar",
      "Samokatlar",
      "Futbol to‘plari",
      "Basketbol to‘plari",
      "Shaxmatlar",
    ],
  },
  {
    name: "Bolalar uchun",
    subCategories: [
      "O‘yinchoqlar",
      "Aravachalar",
      "Ta’lim anjomlari",
      "Bolalar kiyimi",
      "Bolalar velosipedlari",
      "Multfilm DVDlar",
    ],
  },
  {
    name: "Avtomobil mahsulotlari",
    subCategories: [
      "Avtomobil audio tizimlari",
      "GPS navigatsiyalar",
      "Avtomobil tozalovchi vositalar",
      "G‘ildiraklar va shinalar",
      "O‘rindiqlar qoplamalari",
    ],
  },
  {
    name: "Oziq-ovqat va ichimliklar",
    subCategories: [
      "Choy va qahva",
      "Shirinliklar",
      "Konserva mahsulotlari",
      "Gazlangan ichimliklar",
      "Sut mahsulotlari",
    ],
  },
];

const Navbar = () => {
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [open, setOpen] = useState(false);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  const goToCart = () => {
    navigate("/cart");
  };

  return (
    <div className="navbar1">
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/" className="nav-link5">
            0% Muddatli to'lov
          </Link>
          <Link to="/discounts" className="nav-link4">
            Chegirmalar
          </Link>
          <Link to="/games" className="nav-link3">
            Yutuqli o'yinlar
          </Link>
          <Link to="/map" className="nav-link2">
            Sayt xaritasi
          </Link>
        </div>
        <div className="nav-right">
          <span className="contact">+998 (71) 202 202 1</span>
          <Link to="/sell" className="nav-link1">
            olcha da soting
          </Link>
          <span className="language">Ўз | O'z | Рус</span>
        </div>
      </nav>

      <nav className="navbar0">
        <Link to="/" className="logo-link">
          <h1 className="logo">olcha</h1>
        </Link>
        <button
          className={`catalog-btn ${isMenuOpen ? "active" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰ Katalog
        </button>

        <div className="search-box">
          <Link to="/search">
            <input
              id="navbarInput"
              type="text"
              placeholder="Katalog boyicha qidirish"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Link>
          <button className="search-btn" onClick={handleSearch}>
            🔍
          </button>
        </div>

        <div className="icons">
          <span>📊 Taqoslash</span>
          <span>❤️ Sevimlilar</span>
          <span onClick={goToCart}>🛒 Savatcha ({cartItems.length})</span>
          <div>
            <span onClick={() => setOpen(true)}>🤵 kirish</span>
          </div>
          {open && (
            <div className="modal">
              <h1>
                Tizimga kirish yoki <br /> profil yaratish
              </h1>
              <p>Telefon raqami</p>
              <input type="tel" placeholder="+998 (__) ___-__-__" />
              <button onClick={() => setOpen(false)}>Tasdiqlash</button>
            </div>
          )}
        </div>
      </nav>

      {isMenuOpen && (
        <div className="catalog-menu">
          <div className="catalog-left">
            {categories.map((cat, index) => (
              <div
                key={index}
                className="catalog-item"
                onMouseEnter={() => setSelectedCategory(cat)}
              >
                {cat.name}
              </div>
            ))}
          </div>
          <div className="catalog-right">
            {selectedCategory &&
              selectedCategory.subCategories.map((sub, index) => (
                <div key={index} className="sub-category">
                  {sub}
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
