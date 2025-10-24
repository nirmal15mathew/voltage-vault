import React from "react";


export default function CelebrationButton() {
  

  return (
    <button
      onClick={handleCelebrate}
      style={{
        padding: "10px 20px",
        fontSize: "18px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      Celebrate 🎊
    </button>
  );
}
