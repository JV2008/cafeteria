"use client";

import "./Hero.css"; 

export function Hero() {


  return (
    <section className="hero-section">
      <div className="hero-text">
        <h1 className="hero-title">BEM-VINDOS ao</h1>
        <h2 className="hero-subtitle">Quintiliano’s Coffes</h2>
        <p className="hero-phrase">
          Nada como um cafézinho para começar o dia!
        </p>
        <p className="hero-description">
          Nossos cafézinhos são feitos com ingredientes selecionados, para mudar a forma de olhar a vida nosso objetivo é provocar novos sentidos e trazer diversas experiências.
        </p>
      </div>

      <div className="custom-image-container">
        <img src="/cafefundo.jpg" alt="café" />
      </div>
    </section>
  );
}
