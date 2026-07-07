import "./../styles/Proposal.css";
import FloatingHearts from "./FloatingHearts";
import MovingNoButton from "./MovingNoButton";
import Celebration from "./Celebration";
import { motion } from "framer-motion";
import { useState } from "react";
import CoupleAnimation from "./CoupleAnimation";
import Stars from "./Stars";
import FireworksEffect from "./FireworksEffect";
import BackgroundMusic from "./BackgroundMusic";

function Proposal() {

    const [accepted, setAccepted] = useState(false);

    const handleYes = () => {
        setAccepted(true);
    };

    return (
        <div className="proposal-page">

            <FloatingHearts />
            {!accepted && (
            <motion.div
                className="proposal-card"
                initial={{
                    opacity: 0,
                    y: 80,
                    scale: 0.8,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                }}
                transition={{
                    duration: 0.8,
                }}
            >

                <motion.div
                    className="proposal-heart"
                    animate={{
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 1,
                    }}
                >
                    ❤️
                </motion.div>

                <h1>
                    Will You Be My
                    <br />
                    Girlfriend?
                </h1>

                <p>
                    Every moment with you feels magical ✨
                    <br />
                    Will you make my life even more beautiful? 💖
                </p>

                <div className="proposal-buttons">

                    <motion.button
                        className="yes-btn"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleYes}
                    >
                        ❤️ YES ❤️
                    </motion.button>

                    {!accepted && <MovingNoButton />}

                </div>

            </motion.div>
            )}

            {!accepted && <MovingNoButton />}

            {accepted && (
                <>
                    <Celebration />

                    <FloatingHearts />
                    <FireworksEffect />
                    <Stars />
                    <BackgroundMusic />
                    <CoupleAnimation />

                     
                </>
            )}

        </div>
    );
}

export default Proposal;