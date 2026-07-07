import { useEffect } from "react";
import confetti from "canvas-confetti";


function FireworksEffect() {

    useEffect(() => {

        console.log("Fireworks Started");

        // First Big Blast
        confetti({
            particleCount: 180,
            spread: 120,
            startVelocity: 55,
            origin: {
                x: 0.5,
                y: 0.6
            },
            colors: [
                "#ff2d75",
                "#ff69b4",
                "#ff1493",
                "#ffffff",
                "#ffd700"
            ]
        });

        // Continuous Celebration
        const duration = 5000;
        const end = Date.now() + duration;

        const interval = setInterval(() => {

            if (Date.now() > end) {
                clearInterval(interval);
                return;
            }

            // Left Side
            confetti({
                particleCount: 20,
                angle: 60,
                spread: 70,
                startVelocity: 45,
                origin: {
                    x: 0,
                    y: 0.7
                },
                colors: [
                    "#ff2d75",
                    "#ff69b4",
                    "#ffffff"
                ]
            });

            // Right Side
            confetti({
                particleCount: 20,
                angle: 120,
                spread: 70,
                startVelocity: 45,
                origin: {
                    x: 1,
                    y: 0.7
                },
                colors: [
                    "#ff2d75",
                    "#ff69b4",
                    "#ffffff"
                ]
            });

        }, 300);

        return () => clearInterval(interval);

    }, []);

    return null;
}

export default FireworksEffect;