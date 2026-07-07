import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const messages = [
    "💔 No",
    "🥺 Are you sure?",
    "😂 Nice Try!",
    "😜 Catch Me!",
    "❤️ Think Again",
    "🤭 Impossible!",
    "🥹 Please...",
    "💖 Just Press YES ❤️",
];

const BUTTON_WIDTH = 180;
const BUTTON_HEIGHT = 60;
const SAFE_DISTANCE = 130;
const MOVE_DISTANCE = 50;

export default function MovingNoButton() {

    const [pos, setPos] = useState({
        x: window.innerWidth / 2 + 70,
        y: window.innerHeight / 2 + 120,
    });

    const [count, setCount] = useState(0);

    useEffect(() => {

        const handleMove = (e) => {

            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const centerX = pos.x + BUTTON_WIDTH / 2;
            const centerY = pos.y + BUTTON_HEIGHT / 2;

            const dx = centerX - mouseX;
            const dy = centerY - mouseY;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > SAFE_DISTANCE) return;

            const angle = Math.atan2(dy, dx);

            let nextX = pos.x + Math.cos(angle) * MOVE_DISTANCE;
            let nextY = pos.y + Math.sin(angle) * MOVE_DISTANCE;

            const padding = 20;

            nextX = Math.max(
                padding,
                Math.min(nextX, window.innerWidth - BUTTON_WIDTH - padding)
            );

            nextY = Math.max(
                padding,
                Math.min(nextY, window.innerHeight - BUTTON_HEIGHT - padding)
            );

            setPos({
                x: nextX,
                y: nextY,
            });

            setCount((c) => c + 1);
        };

        window.addEventListener("mousemove", handleMove);

        return () => window.removeEventListener("mousemove", handleMove);

    }, [pos]);

    const scale = Math.max(0.55, 1 - count * 0.04);

    return (
        <motion.button
            className="moving-no-btn"

            animate={{
                x: pos.x,
                y: pos.y,
                scale,
                rotate: count * 10,
            }}

            transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
            }}

            style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: BUTTON_WIDTH,
                height: BUTTON_HEIGHT,
            }}
        >
            {messages[Math.min(count, messages.length - 1)]}
        </motion.button>
    );
}