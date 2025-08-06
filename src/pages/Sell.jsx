import { useState } from "react";
import logo from "../assets/header-img.D_UpchxS.png";
import "./Sell.css";
import Modal from "../pages/Modal";

function Sell() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="container1">
      <div className="text-content">
        <h1>Tovarlaringizni Olcha da soting</h1>
        <p>
          Olcha do'koniga mahsulotlaringizni ro'yxatga kiriting va
          savdolaringizni oshiring
        </p>
        <button className="btn" onClick={() => setIsModalOpen(true)}>
          Hamkorga aylaning
        </button>
      </div>
      <div className="image-content">
        <img src={logo} alt="" />
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
    </div>
  );
}

export default Sell;
