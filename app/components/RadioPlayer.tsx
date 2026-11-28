'use client'

import { useContext, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { PlayerContext } from "../layouts/RadioLayout";

const RadioPlayer = () => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(20);
    const [oldVolume, setOldVolume] = useState(volume);
    const context = useContext(PlayerContext);

    if (!context) {
        throw new Error("PlayerContext must be used within a PlayerProvider");
    };

    const { currentStation } = context;

    const tooglePlayButton = () => {
        if(!audioRef.current) return;

        if(!currentStation) return;

        if(isPlaying){
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const vol = parseInt(e.target.value);
        setVolume(vol)
        if (audioRef.current) {
            audioRef.current.volume = vol / 100;
            window.settings?.set('volume', vol);
        }
    };

    const handleVolumeMute = () => {
        if (volume > 0) {
            setOldVolume(volume);
            setVolume(0);
            window.settings?.set('volume', 0);
        } else {
            setVolume(oldVolume);
            window.settings?.set('volume', oldVolume);
        }
    };

    useEffect(() => {
        window.settings?.get('volume').then((value) => {
            if(audioRef.current) {
                audioRef.current.volume = value / 100;
                setVolume(value)
            }
        }).catch(console.error);
    }, );

    useEffect(() => {
        const audio = audioRef.current;

        if (!audio || !currentStation) return;

        const playAudio = async () => {
            try {
                audio.src = currentStation.url;
                await audio.play();
                setIsPlaying(true);
            } catch (err) {
                console.log("ERROR: ", err);
                setIsPlaying(false);
            };
        };

        playAudio();
    }, [currentStation]);

    return(
        <div className="w-screen flex flex-col justify-between align-middle bg-gray-900">
            <audio ref={audioRef} />

            <div className="w-screen flex flex-row justify-between align-middle">
                <div className="flex flex-row">
                    {currentStation ?
                        <Image
                            className=""
                            src={currentStation ? "./" + currentStation.image : ""}
                            alt={currentStation ? currentStation.name : "no station selected"}
                            width={90}
                            height={80}
                        />
                        : ''
                    }
                    <div className="flex flex-col justify-center text-1xl pl-4">
                        {currentStation?.name}
                    </div>
                </div>

                <Image
                    className="dark:invert flex flex-col justify-center mr-3 m-auto"
                    src={isPlaying ? "./pause.png" : "./play.png"}
                    alt="Player Button"
                    width={47}
                    height={47}
                    onClick={tooglePlayButton}
                />
            </div>

            <div className="flex flex-row w-screen bg-black">

                <Image
                    className="dark:invert flex flex-col justify-center m-auto ml-2"
                    src={volume>0 ? "./volume.png" : "./mute.png"}
                    alt="Mute Button"
                    width={20}
                    height={20}
                    onClick={handleVolumeMute}
                />
                
                <input
                    className="m-2 w-screen outline-none bg-gray-400 rounded-2xl accent-gray-100 cursor-pointer"
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={handleVolumeChange}
                />
            </div>
        </div>
    )
}

export default RadioPlayer