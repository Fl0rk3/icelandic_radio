'use client'

import { useContext } from "react";
import Image from "next/image";
import Station from "../types/StationDataInterface";
import { PlayerContext } from "../layouts/RadioLayout";

const StationCard = ({ station }: { station: Station }) => {
    const context = useContext(PlayerContext);

    if (!context) {
        throw new Error('PlayerContext must be used within a PlayerProvider');
    }

    const { setCurrentStation } = context;

    const chooseStation = () => {
        setCurrentStation(station)
    };

    return(
        <div className="flex w-screen flex-row align-middle hover:bg-slate-700" key={station.id} onClick={chooseStation}>
            <Image
                src={"/" + station.image}
                alt={station.name}
                width={90}
                height={80}
            />
            <div className='flex flex-col justify-center text-2xl pl-4'>
                {station.name}
            </div>
        </div>
    );
}

export default StationCard