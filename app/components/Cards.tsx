import { linhafini } from "../data/fini";
import { boloDePote } from "../data/produtos";
import "./Cards.css";

export default function Cards() {
  return (
    <section className="cards-section">
      <h2 className="cards-title">Promoções do dia</h2>

      <main className="cards-container">
        {boloDePote.map((product, index) => (
          <div key={index} className="card">
            <div className="card-image-wrapper">
              <img className="card-image" src={product.image} alt={product.title} />
            </div>
            <div className="card-content">
              <div>
                <h3 className="card-title">{product.title}</h3>
                <p className="card-description">{product.description}</p>
              </div>
              <button className="card-button">Comprar : {product.price}</button>
            </div>
          </div>
        ))}
      </main>
         <h2 className="cards-title"> Linha Kids</h2>
         <h4 className="cards-title"> Venha conhecer a nossa linha fini com sabores especiais com uma experiencia única para os pequenos</h4>
      <main className="cards-container">
        {linhafini.map((product, index) => (
          <div key={index} className="card">
            <div className="card-image-wrapper">
              <img className="card-image" src={product.image} alt={product.title} />
            </div>
            <div className="card-content">
              <div>
                <h3 className="card-title">{product.title}</h3>
                <p className="card-description">{product.description}</p>
              </div>
              <button className="card-button">Comprar : {product.price}</button>
            </div>
          </div>
        ))}
      </main>
    </section>
  );
}
