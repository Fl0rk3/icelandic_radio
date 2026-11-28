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
        <div className="w-screen mb-auto overflow-auto scrollbar-thin scrollbar-track-gray-900 scrollbar-thumb-gray-500 pt-2">
            {stationsItems}
        </div>
    )
}

export default StationList