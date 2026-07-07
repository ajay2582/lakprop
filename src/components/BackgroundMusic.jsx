import { useEffect, useRef, useState } from "react";
import music from "../assets/music.mp3";

function BackgroundMusic() {

    const audioRef = useRef(null);

    const [playing, setPlaying] = useState(true);

    useEffect(() => {

        audioRef.current.volume = 0.5;

        audioRef.current.play().catch(() => {});

    }, []);

    const toggleMusic = () => {

        if (playing) {

            audioRef.current.pause();

        } else {

            audioRef.current.play();

        }

        setPlaying(!playing);

    };

    return (

        <>

            <audio

                ref={audioRef}

                loop

                src={music}

            />

            <button

                className="music-btn"

                onClick={toggleMusic}

            >

                {playing ? "🔊 Music" : "🔇 Muted"}

            </button>

        </>

    );

}

export default BackgroundMusic;