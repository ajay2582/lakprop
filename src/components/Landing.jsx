import "./../styles/Landing.css";
import FloatingHearts from "./FloatingHearts";
import Stars from "./Stars";
import Petals from "./Petals";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

function Landing({ onContinue }) {

  return (
    <div className="landing">

      <Stars />
      <FloatingHearts />
      <Petals />

      <motion.div
        className="content"
        initial={{ opacity: 0, scale: .7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >

        <h1 className="title">
          Hey Aarti ❤️
        </h1>

        <p className="subtitle">

          <Typewriter

            words={[
              "I have something special for you ❤️",
              "Please stay till the end 🥺",
              "I hope this makes you smile 😊"
            ]}

            loop={0}

            cursor

            cursorStyle="|"

            typeSpeed={70}

            deleteSpeed={40}

            delaySpeed={1800}

          />

        </p>

        <motion.button

          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 30px hotpink"
          }}

          whileTap={{
            scale: .95
          }}

          onClick={onContinue}

        >

          Continue 💖

        </motion.button>

      </motion.div>

    </div>
  );
}

export default Landing;