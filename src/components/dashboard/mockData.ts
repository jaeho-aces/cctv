export interface ServerMetric {
    id: string;
    name: string;
    location: string;
    cpu: number;
    memory: number;
    disk: number;
    network: number;
    status: 'active' | 'warning' | 'error';
}

export const generateMockData = (count: number = 12): ServerMetric[] => {
    return Array.from({ length: count }).map((_, i) => ({
        id: `server-${i + 1}`,
        name: `Video Transcoding/Distribution Server ${i + 1}`,
        location: i % 2 === 0 ? 'Traffic Center' : 'Gimcheon Head Office',
        cpu: Math.floor(Math.random() * 100),
        memory: Math.floor(Math.random() * 100),
        disk: Math.floor(Math.random() * 100),
        network: parseFloat((Math.random() * 100).toFixed(2)),
        status: Math.random() > 0.9 ? 'error' : Math.random() > 0.7 ? 'warning' : 'active',
    }));
};
