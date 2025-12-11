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

// Generate realistic tree data with servers and cameras
const generateTreeData = (): TreeNode[] => {
    const tree: TreeNode[] = [];
    const serverTypes = ['Media', 'Storage', 'Gateway', 'Stream', 'Encode'];

    // 김천 본사 - 78 servers, 427 cameras
    const kimcheonServers = 78;
    const kimcheonCamerasPerServer = Math.floor(427 / kimcheonServers);
    const kimcheonExtraCameras = 427 % kimcheonServers;

    for (let i = 0; i < kimcheonServers; i++) {
        const serverType = serverTypes[i % serverTypes.length];
        const serverNum = Math.floor(i / serverTypes.length) + 1;
        const serverIp = `192.168.1.${101 + i}`;

        const camerasForThisServer = kimcheonCamerasPerServer + (i < kimcheonExtraCameras ? 1 : 0);
        const cameras: TreeNode[] = [];

        for (let j = 0; j < camerasForThisServer; j++) {
            const cameraId = i * 10 + j + 1;
            cameras.push({
                id: `cam-kc-${cameraId}`,
                label: `CAM-KC-${String(cameraId).padStart(3, '0')}`,
                type: 'camera',
            });
        }

        tree.push({
            id: `server-kc-${i + 1}`,
            label: `${serverIp} (${serverType}-KC-${String(serverNum).padStart(2, '0')})`,
            type: 'server',
            isOpen: i === 0, // 첫 번째 서버만 열림
            children: [
                {
                    id: `region-kc-${i + 1}`,
                    label: '김천 본사',
                    type: 'region',
                    isOpen: i === 0,
                    children: cameras,
                },
            ],
        });
    }

    // 교통 센터 - 51 servers, 257 cameras
    const trafficServers = 51;
    const trafficCamerasPerServer = Math.floor(257 / trafficServers);
    const trafficExtraCameras = 257 % trafficServers;

    for (let i = 0; i < trafficServers; i++) {
        const serverType = serverTypes[i % serverTypes.length];
        const serverNum = Math.floor(i / serverTypes.length) + 1;
        const serverIp = `192.168.2.${101 + i}`;

        const camerasForThisServer = trafficCamerasPerServer + (i < trafficExtraCameras ? 1 : 0);
        const cameras: TreeNode[] = [];

        for (let j = 0; j < camerasForThisServer; j++) {
            const cameraId = i * 10 + j + 1;
            cameras.push({
                id: `cam-tc-${cameraId}`,
                label: `CAM-TC-${String(cameraId).padStart(3, '0')}`,
                type: 'camera',
            });
        }

        tree.push({
            id: `server-tc-${i + 1}`,
            label: `${serverIp} (${serverType}-TC-${String(serverNum).padStart(2, '0')})`,
            type: 'server',
            isOpen: false,
            children: [
                {
                    id: `region-tc-${i + 1}`,
                    label: '교통 센터',
                    type: 'region',
                    isOpen: false,
                    children: cameras,
                },
            ],
        });
    }

    return tree;
};

export const mockTreeData: TreeNode[] = generateTreeData();

export const mockDeviceData: Device[] = [
    { id: 'CCTV-KC-001', hq: '김천 본사', branch: '본관 1층', ip: '192.168.1.101', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:25:00', registered: '2023-03-15' },
    { id: 'CCTV-KC-002', hq: '김천 본사', branch: '본관 2층', ip: '192.168.1.102', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:24:30', registered: '2023-03-15' },
    { id: 'CCTV-KC-003', hq: '김천 본사', branch: '주차장 입구', ip: '192.168.1.103', status: 'active', size: '1920x1080', fps: 25, lastChecked: '2025-12-11 11:25:15', registered: '2023-04-20' },
    { id: 'CCTV-KC-004', hq: '김천 본사', branch: '주차장 출구', ip: '192.168.1.104', status: 'warning', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:20:00', registered: '2023-04-20' },
    { id: 'CCTV-KC-005', hq: '김천 본사', branch: '서버실', ip: '192.168.1.105', status: 'active', size: '3840x2160', fps: 30, lastChecked: '2025-12-11 11:25:45', registered: '2024-01-10' },
    { id: 'CCTV-KC-006', hq: '김천 본사', branch: '로비', ip: '192.168.1.106', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:24:50', registered: '2023-03-15' },
    { id: 'CCTV-KC-007', hq: '김천 본사', branch: '회의실 A', ip: '192.168.1.107', status: 'active', size: '1920x1080', fps: 25, lastChecked: '2025-12-11 11:25:20', registered: '2023-06-01' },
    { id: 'CCTV-KC-008', hq: '김천 본사', branch: '회의실 B', ip: '192.168.1.108', status: 'inactive', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 10:15:00', registered: '2023-06-01' },
    { id: 'CCTV-KC-009', hq: '김천 본사', branch: '비상계단', ip: '192.168.1.109', status: 'active', size: '1280x720', fps: 20, lastChecked: '2025-12-11 11:25:10', registered: '2023-03-15' },
    { id: 'CCTV-KC-010', hq: '김천 본사', branch: '옥상', ip: '192.168.1.110', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:24:40', registered: '2023-05-12' },

    { id: 'CCTV-TC-001', hq: '교통 센터', branch: '관제실', ip: '192.168.2.101', status: 'active', size: '3840x2160', fps: 30, lastChecked: '2025-12-11 11:25:30', registered: '2023-02-20' },
    { id: 'CCTV-TC-002', hq: '교통 센터', branch: '출입구', ip: '192.168.2.102', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:25:00', registered: '2023-02-20' },
    { id: 'CCTV-TC-003', hq: '교통 센터', branch: '주차장', ip: '192.168.2.103', status: 'active', size: '1920x1080', fps: 25, lastChecked: '2025-12-11 11:24:55', registered: '2023-03-10' },
    { id: 'CCTV-TC-004', hq: '교통 센터', branch: '복도 1층', ip: '192.168.2.104', status: 'warning', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:18:00', registered: '2023-02-20' },
    { id: 'CCTV-TC-005', hq: '교통 센터', branch: '복도 2층', ip: '192.168.2.105', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:25:25', registered: '2023-02-20' },
    { id: 'CCTV-TC-006', hq: '교통 센터', branch: '서버실', ip: '192.168.2.106', status: 'active', size: '3840x2160', fps: 30, lastChecked: '2025-12-11 11:25:40', registered: '2024-01-15' },
    { id: 'CCTV-TC-007', hq: '교통 센터', branch: '비상구', ip: '192.168.2.107', status: 'active', size: '1280x720', fps: 20, lastChecked: '2025-12-11 11:25:05', registered: '2023-02-20' },
    { id: 'CCTV-TC-008', hq: '교통 센터', branch: '외부 정문', ip: '192.168.2.108', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:24:45', registered: '2023-04-05' },
    { id: 'CCTV-TC-009', hq: '교통 센터', branch: '외부 후문', ip: '192.168.2.109', status: 'active', size: '1920x1080', fps: 30, lastChecked: '2025-12-11 11:25:15', registered: '2023-04-05' },
    { id: 'CCTV-TC-010', hq: '교통 센터', branch: '장비실', ip: '192.168.2.110', status: 'active', size: '1920x1080', fps: 25, lastChecked: '2025-12-11 11:24:35', registered: '2023-05-20' },
];
