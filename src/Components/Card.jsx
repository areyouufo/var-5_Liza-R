import "./Card.css";

function Card({ card }) {
  return (
    <article className="card">
      <img
        className="card__image"
        src={card.image}
        alt={card.name}
      />

      <div className="card__content">
        <div className="card__header">
          <h3>{card.name}</h3>
          <span>${card.price}</span>
        </div>

        <p>{card.description}</p>

        <button className="card__button">
          Order Now
        </button>
      </div>
    </article>
  );
}

export default Card;