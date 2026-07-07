import { motion } from "framer-motion";
import { useState } from "react";

import boy from "../assets/boy.png";
import girl from "../assets/girl.png";

import "./../styles/CoupleAnimation.css";

function CoupleAnimation() {

    const [showMessage, setShowMessage] = useState(false);
    const isMobile = window.innerWidth <= 768;
    const moveDistance = isMobile
    ? window.innerWidth * 0.20
    : 420;

    return (

        <div className="couple-container">

            <div className="couple-glow"></div>

            <motion.img

                src={boy}

                alt="Boy"

                className="boy"

                initial={{ x: -500 }}

                animate={{
                    x: isMobile ? 60 : 420
                }}

                transition={{

                    duration: 4,

                    ease: "easeInOut"

                }}

            />

            <motion.img

                src={girl}

                alt="Girl"

                className="girl"

                initial={{ x: 500 }}

                animate={{
                    x: isMobile ? -50 : -420
                }}

                transition={{

                    duration: 4,

                    ease: "easeInOut"

                }}

                onAnimationComplete={() => {

                    setTimeout(() => {

                        setShowMessage(true);

                    }, 2000);

                }}

            />

            <motion.div

                className="love-heart"

                initial={{

                    opacity: 0,

                    scale: 0

                }}

                animate={{

                    opacity: 1,

                    scale: [0, 1.8, 1, 1.5, 1]

                }}

                transition={{

                    delay: 4,

                    duration: 2,

                    repeat: Infinity

                }}

            >

                ❤️

            </motion.div>

            {

                showMessage &&

                <motion.div

                    className="final-message"

                    initial={{

                        opacity: 0,

                        y: 40

                    }}

                    animate={{

                        opacity: 1,

                        y: 0

                    }}

                    transition={{

                        duration: 1

                    }}

                >

                    Forever Starts Here ❤️

                </motion.div>

            }

        </div>

    );

}

export default CoupleAnimation;