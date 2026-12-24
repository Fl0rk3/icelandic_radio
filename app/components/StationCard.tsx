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

    const { currentStation, setCurrentStation } = context;

    const chooseStation = () => {
        if (station != currentStation) setCurrentStation(station);
    };

    const isActive = currentStation == station ? "outline-2 font-bold box-content cursor-auto" : 'cursor-pointer hover:bg-gray-400';

    return(
        <div className={`flex w-8/9 h-13 flex-row align-middle bg-gray-500 m-auto rounded-2xl overflow-hidden mb-2 ${isActive}`}
            key={station.id} onClick={chooseStation}>
            <Image
                className="h-13 w-auto"
                src={"https://icelandic-radio-api.florke15.workers.dev/api/stationImages/160x85/" + station.logo}
                alt={station.name}
                width={90}
                height={80}
                unoptimized
            />
            <div className='flex flex-col justify-center text-2xl pl-4'>
                {station.name}
            </div>
        </div>
    );
}

export default StationCard