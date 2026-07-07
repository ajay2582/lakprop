import { useEffect } from "react";
import confetti from "canvas-confetti";

function Celebration() {

    useEffect(() => {

        const duration = 4000;

        const end = Date.now() + duration;

        (function frame() {

            confetti({
                particleCount:6,
                angle:60,
                spread:60,
                origin:{x:0}
            });

            confetti({
                particleCount:6,
                angle:120,
                spread:60,
                origin:{x:1}
            });

            if(Date.now() < end){

                requestAnimationFrame(frame);

            }

        })();

    },[]);

    return null;

}

export default Celebration;