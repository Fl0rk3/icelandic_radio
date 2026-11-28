'use client'
import { createContext, useState } from "react";
import RadioPlayer from "./../components/RadioPlayer";
import StationList from "./../components/StationList";
import Station from "../types/StationDataInterface";

type PlayerContext = {
    currentStation: Station | null;
    setCurrentStation: React.Dispatch<React.SetStateAction<Station | null>>;
}

export const PlayerContext = createContext<PlayerContext | undefined>(undefined);

export default function RadioLayout() {
    const [currentStation, setCurrentStation] = useState<Station | null>(null)

    return (
        <div className="h-screen w-screen flex flex-col justify-between bg-gray-700 select-none">
            <PlayerContext.Provider
                value={{
                    currentStation,
                    setCurrentStation
                }}
            >
                <header className="flex justify-center text-4xl pt-2 pb-2 bg-gray-900 w-screen">
                    Útvarp Ísland
                </header>
                
                <StationList />

                <RadioPlayer />
            </PlayerContext.Provider>
        </div>
    );
}
