'use client'

import { useContext, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { PlayerContext } from "../layouts/RadioLayout";

const RadioPlayer = () => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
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
        setIsError(false);
        const audio = audioRef.current;

        if (!audio || !currentStation) return;

        const playAudio = async () => {
            try {
                audio.src = currentStation.stream_url;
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
            <audio 
                ref={audioRef} 
                onLoadStart={() =>{
                    setIsLoading(true);
                    setIsPlaying(false);
                }}
                onPlaying={() => {
                    setIsLoading(false);
                    setIsPlaying(true);
                }}
                onError={(_err) =>{
                    setIsLoading(false);
                    setIsError(true);
                }}
            />

            <div className="w-screen flex flex-row justify-between align-middle h-11.75">
                <div className="flex flex-row h-">
                    {currentStation ?
                        isLoading || isError ?
                            <div className="flex w-20 flex-row items-center justify-center overflow-hidden">
                                <div className="scale-80 flex justify-center items-center content-center">
                                    <Image
                                        className="invert"
                                        src={"./180-ring.svg"}
                                        alt={"loading"}
                                        height={47}
                                        width={47}
                                    />
                                </div>
                            </div>
                        : 
                            <Image
                                className=""
                                src={currentStation ? "https://icelandic-radio-api.florke15.workers.dev/api/stationImages/160x85/" + currentStation.logo : ""}
                                alt={currentStation ? currentStation.name : "no station selected"}
                                height={47}
                                width={80}
                            />
                    : ''
                    }
                    <div className="flex flex-col justify-center text-1xl pl-4">
                        {currentStation ? 
                            isLoading ?
                                "Loading..."
                            :
                                isError ?
                                    "Can't play this station."
                                :
                                    currentStation.name
                        : ''
                        }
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