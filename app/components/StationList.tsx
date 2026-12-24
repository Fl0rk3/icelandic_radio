import React, { useEffect, useState } from "react";
import StationCard from './StationCard';
import Station from "../types/StationDataInterface";
import Image from "next/image"

const StationList: React.FC = () => {
    const [stations, setStations] = useState<Station[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        window.radioApi?.getStations()
            .then((data) => {
                setStations(Array.isArray(data) ? data : data.stations)
            })
            .catch((err) => {
                console.error('Error during load stations:', err);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, []);

    if (isLoading) 
        return(
            <div className="w-screen flex flex-col items-center">
                <Image
                    className="invert"
                    src={"./180-ring.svg"}
                    alt={"loading"}
                    height={47}
                    width={47}
                />
                <div className="text-center mt-5">
                    Fetching stations...
                </div>
            </div>
        );

    const stationsItems = stations?.map((station: Station, index) =>
        <StationCard
            key={index}
            station={station}
        />
    );
    return(
        <div className="w-screen mb-auto overflow-auto scrollbar-thin scrollbar-track-gray-900 scrollbar-thumb-gray-500 pt-2">
            {stationsItems}
        </div>
    )
}

export default StationList