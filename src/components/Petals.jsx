import "./../styles/Petals.css";

function Petals() {

  const petals = Array.from({ length: 18 });

  return (
    <div className="petals-container">

      {petals.map((_, index) => (

        <span
          key={index}
          className="petal"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${6 + Math.random() * 4}s`
          }}
        >
          🌸
        </span>

      ))}

    </div>
  );
}

export default Petals;