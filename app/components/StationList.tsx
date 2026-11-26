import React from "react";
import stations from '../data/stations.json'
import StationCard from './StationCard';
import Station from "../types/StationDataInterface";

const StationList: React.FC = () => {
    const stationsItems = stations.map((station: Station, index) =>
        <StationCard
            key={index}
            station={station}
        />
    );
    return(
        <div className="flex w-screen flex-col justify-around mb-auto">
            {stationsItems}
        </div>
    )
}

export default StationList