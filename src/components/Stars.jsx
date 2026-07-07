import "./../styles/Stars.css";

function Stars() {

  const stars = Array.from({ length: 60 });

  return (
    <div className="stars-container">

      {stars.map((_, index) => (
        <span
          key={index}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`
          }}
        ></span>
      ))}

    </div>
  );
}

export default Stars;