import React, { useState } from "react";

export default function ModoOscuro() {
  const [visible, setVisible] = useState(false);
  const [frase, setFrase] = useState("");

  const frases = [
    "🦇 Modo oscuro próximamente… cuando salga de la cueva 🕳️",
    "💤 Shhh… el modo oscuro está dormido.",
    "😎 No hay modo oscuro, solo estilo claro brillante."
  ];

  const mostrarPopup = () => {
    const randomFrase = frases[Math.floor(Math.random() * frases.length)];
    setFrase(randomFrase);
    setVisible(true);
    setTimeout(() => setVisible(false), 4000);
  };

  return (
    <div className="modo-oscuro-container">
      <button type="button" aria-label="Modo oscuro" id="modoOscuroBtn" onClick={mostrarPopup}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21 14.2A9.5 9.5 0 0 1 9.8 3 9.5 9.5 0 1 0 21 14.2Z" />
        </svg>
      </button>

      {visible && (
        <div id="popupModoOscuro" className="popup-mostrar">
          <p>{frase}</p>
        </div>
      )}
    </div>
  );
}
