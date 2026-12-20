import Station from "../types/StationDataInterface";

export {}

declare global {
    interface Window {
        settings: {
            get: (key: string) => Promise<number>;
            set: (key: string, value: number) => Promise<void>;
        },
        radioApi: {
            getStations: () => Promise<{stations: Station[]} | Station[]>;
        }
    }
}