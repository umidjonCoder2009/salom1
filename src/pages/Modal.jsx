import React from "react";
import "./Modal.css";

const Modal = ({ isOpen, onClose }) => {
  if (!isOpen) return null; // Agar ochiq bo‘lmasa, hech narsa qaytarmaydi

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        <h2>Hamkor bo'lish</h2>
        <form>
          <div className="input-group">
            <input type="text" placeholder="Ism" />
            <input type="text" placeholder="Familiya" />
          </div>
          <input type="tel" placeholder="Telefon raqami" />
          <input type="email" placeholder="Elektron pochta" />
          <textarea placeholder="Izoh"></textarea>
          <button type="submit" className="submit-btn">
            Tasdiqlash
          </button>
        </form>
      </div>
    </div>
  );
};

export default Modal;
