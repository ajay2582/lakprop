import "./../styles/FloatingHearts.css";

const hearts = [
  { left: "5%", delay: "0s", duration: "7s", size: "22px" },
  { left: "15%", delay: "1s", duration: "9s", size: "28px" },
  { left: "25%", delay: "2s", duration: "8s", size: "24px" },
  { left: "35%", delay: "3s", duration: "10s", size: "26px" },
  { left: "45%", delay: "4s", duration: "7s", size: "20px" },
  { left: "55%", delay: "5s", duration: "9s", size: "30px" },
  { left: "65%", delay: "2s", duration: "8s", size: "24px" },
  { left: "75%", delay: "4s", duration: "11s", size: "26px" },
  { left: "85%", delay: "1s", duration: "9s", size: "22px" },
  { left: "95%", delay: "3s", duration: "8s", size: "28px" },
];

function FloatingHearts() {
  return (
    <div className="floating-hearts-container">
      {hearts.map((item, index) => (
        <span
          key={index}
          className="floating-heart"
          style={{
            left: item.left,
            fontSize: item.size,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}

export default FloatingHearts;