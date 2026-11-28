export {}

declare global {
    interface Window {
        settings: {
            get: (key: string) => Promise<number>;
            set: (key: string, value: number) => Promise<void>;
        }
    }
}