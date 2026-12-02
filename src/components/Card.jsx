function Card({ title, subtitle, image, content }) {
  return (
    <article className="info-card">
      {image && <img className="card-image" src={image} alt={title} />}
      <div className="card-body">
        <h2>{title}</h2>
        <h3>{subtitle}</h3>
        <p>{content}</p>
      </div>
    </article>
  );
}

export default Card;