export interface ServerMetric {
    id: string;
    name: string;
    ip: string;
    location: string;
    cpu: number;
    memory: number;
    disk: number;
    network: number;
    status: 'active' | 'warning' | 'critical';
}

export interface TreeNode {
    id: string;
    label: string;
    type: 'server' | 'region' | 'sub-region' | 'camera';
    children?: TreeNode[];
    isOpen?: boolean;
}

export interface Device {
    id: string;
    hq: string;
    branch: string;
    ip: string;
    status: 'active' | 'inactive' | 'warning';
    size: string;
    fps: number;
    lastChecked: string;
    registered: string;
}

export const generateServerData = (count: number = 12): ServerMetric[] => {
    return Array.from({ length: count }).map((_, i) => {
        const id = i + 1;
        const cpu = Math.floor(Math.random() * 100);
        const memory = Math.floor(Math.random() * 100);
        const disk = Math.floor(Math.random() * 90) + 10;
        const network = parseFloat((Math.random() * 100).toFixed(2));

        let status: 'active' | 'warning' | 'critical' = 'active';
        if (cpu > 90 || memory > 90) status = 'critical';
        else if (cpu > 70 || memory > 70) status = 'warning';

        return {
            id: `server-${id}`,
            name: `비디오 변환/분배 서버 ${id}`,
            ip: `192.168.1.${100 + id}`,
            location: i % 2 === 0 ? '교통 센터' : '김천 본사',
            cpu,
            memory,
            disk,
            network,
            status,
        };
    });
};

export const mockTreeData: TreeNode[] = [
    {
        id: 's1',
        label: '172.16.13.21',
        type: 'server',
        isOpen: true,
        children: [
            {
                id: 'r1',
                label: '교통 센터',
                type: 'region',
                isOpen: true,
                children: [
                    { id: 'cam-1', label: '영상 1', type: 'camera' },
                    { id: 'cam-2', label: '영상 2', type: 'camera' },
                ],
            },
            {
                id: 'r2',
                label: '김천 본사',
                type: 'region',
                children: [
                    { id: 'cam-3', label: '영상 3', type: 'camera' },
                    { id: 'cam-4', label: '영상 4', type: 'camera' },
                ],
            },
        ],
    },
    {
        id: 's2',
        label: '172.16.13.22',
        type: 'server',
        children: [
            {
                id: 'r3',
                label: '김천 사무소',
                type: 'region',
                children: [
                    { id: 'sr4', label: '서버실', type: 'sub-region' },
                ],
            },
        ],
    },
];

export const mockDeviceData: Device[] = [
    { id: 'CCTV-001', hq: '서울본부', branch: '서울', ip: '192.168.1.101', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2023-11-24 10:00:00', registered: '2023-01-15' },
    { id: 'CCTV-002', hq: '부산본부', branch: '부산', ip: '192.168.1.102', status: 'inactive', size: '1280x720', fps: 24, lastChecked: '2023-11-24 09:30:00', registered: '2023-02-20' },
    { id: 'CCTV-003', hq: '대전본부', branch: '대전', ip: '192.168.1.103', status: 'active', size: '1920x1080', fps: 60, lastChecked: '2023-11-24 10:05:00', registered: '2023-03-10' },
    { id: 'CCTV-004', hq: '광주본부', branch: '광주', ip: '192.168.1.104', status: 'warning', size: '1920x1080', fps: 30, lastChecked: '2023-11-24 09:45:00', registered: '2023-04-05' },
    { id: 'CCTV-005', hq: '대구본부', branch: '대구', ip: '192.168.1.105', status: 'active', size: '3840x2160', fps: 30, lastChecked: '2023-11-24 10:10:00', registered: '2023-05-12' },
];
