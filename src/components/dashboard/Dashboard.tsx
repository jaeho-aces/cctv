import React from 'react';
import { AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts';
import { Server, Video, HardDrive, Activity, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import '../../styles/dashboard.css';

// --- Mock Data ---
const kimcheonServerData = [
    { name: '정상', value: 72, color: '#10B981' },
    { name: '장애', value: 3, color: '#EF4444' },
    { name: '유휴', value: 3, color: '#F59E0B' },
];

const trafficServerData = [
    { name: '정상', value: 46, color: '#10B981' },
    { name: '장애', value: 2, color: '#EF4444' },
    { name: '유휴', value: 3, color: '#F59E0B' },
];

const kimcheonCameraData = [
    { name: '정상', value: 412, color: '#10B981' },
    { name: '장애', value: 15, color: '#EF4444' },
];

const trafficCameraData = [
    { name: '정상', value: 248, color: '#10B981' },
    { name: '장애', value: 9, color: '#EF4444' },
];

const trafficData = Array.from({ length: 12 }, (_, i) => ({
    time: `${i * 2}:00`,
    in: 50 + Math.random() * 50,
    out: 30 + Math.random() * 40,
}));

const recentActivities = [
    { id: 1, type: 'error', message: '미디어 서버 #2 응답 없음', time: '10:42:15', server: 'Media-SV-02' },
    { id: 2, type: 'warning', message: '디스크 사용량 90% 초과', time: '10:38:00', server: 'Storage-01' },
    { id: 3, type: 'info', message: '시스템 백업 완료', time: '10:30:00', server: 'Backup-Sys' },
    { id: 4, type: 'info', message: '사용자 로그인 (admin)', time: '10:15:22', server: 'Auth-Svc' },
    { id: 5, type: 'success', message: 'CCTV #12 연결 복구', time: '09:55:10', server: 'CCTV-Gateway' },
    { id: 6, type: 'warning', message: 'CPU 부하 높음', time: '09:40:00', server: 'Media-SV-01' },
];

// --- Sub-components ---

const StatCard = ({ item }: { item: { title: string, value: string | number, unit: string, icon: any, color: string, bg: string } }) => (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
        <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{item.title}</p>
            <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900">{item.value}</span>
                <span className="text-sm text-gray-500">{item.unit}</span>
            </div>
        </div>
        <div className={`p-3 rounded-lg ${item.bg}`}>
            <item.icon className={`w-6 h-6 ${item.color}`} />
        </div>
    </div>
);

const DonutChart = ({ data, title, total }: { data: any[], title: string, total: string }) => (
    <div className="flex flex-col items-center">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">{title}</h4>
        <div className="relative w-32 h-32">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-lg font-bold text-gray-900">{total}</span>
            </div>
        </div>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-4 w-full">
            {data.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
                    <span>{entry.name}</span>
                    <span className="font-bold text-gray-700">{entry.value}</span>
                </div>
            ))}
        </div>
    </div>
);

const ActivityItem = ({ item }: { item: typeof recentActivities[0] }) => {
    const getIcon = () => {
        switch (item.type) {
            case 'error': return <AlertCircle className="w-4 h-4 text-red-500" />;
            case 'warning': return <AlertCircle className="w-4 h-4 text-orange-500" />;
            case 'success': return <CheckCircle className="w-4 h-4 text-green-500" />;
            default: return <Clock className="w-4 h-4 text-blue-500" />;
        }
    };
    return (
        <div className="flex gap-3 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 px-2 rounded-md transition-colors">
            <div className="mt-0.5">{getIcon()}</div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{item.message}</p>
                <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-gray-400 font-mono">{item.time}</span>
                    <span className="text-xs text-gray-300">|</span>
                    <span className="text-xs text-gray-500">{item.server}</span>
                </div>
            </div>
        </div>
    );
};

const LocationStatusCard = ({ title, serverData, cameraData, trafficData }: { title: string, serverData: any[], cameraData: any[], trafficData: any[] }) => {
    // Generate a safe ID for SVG definitions by removing spaces
    const safeId = title.replace(/\s+/g, '');

    return (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                    <span className="w-1 h-4 bg-blue-600 rounded-full"></span>
                    {title}
                </h3>
                <button className="text-xs text-blue-600 font-medium hover:underline">상세보기</button>
            </div>

            <div className="flex flex-col gap-6 flex-1">
                {/* Status Charts Group */}
                <div className="flex justify-around items-center bg-gray-50 rounded-lg p-4">
                    <DonutChart title="서버 가동 현황" data={serverData} total={String(serverData.reduce((acc, cur) => acc + cur.value, 0))} />
                    <div className="w-px h-32 bg-gray-200 mx-2"></div>
                    <DonutChart title="카메라 연결 현황" data={cameraData} total={String(cameraData.reduce((acc, cur) => acc + cur.value, 0))} />
                </div>

                {/* Traffic Chart */}
                <div className="flex-1 min-h-[200px] flex flex-col">
                    <h4 className="text-sm font-semibold text-gray-600 mb-4">네트워크 트래픽 추이</h4>
                    <div className="flex-1 w-full min-h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id={`colorIn-${safeId}`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                <Area type="monotone" dataKey="in" stroke="#3b82f6" fillOpacity={1} fill={`url(#colorIn-${safeId})`} name="카메라 수신 (Input)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main Layout ---
const Dashboard: React.FC = () => {
    // Mock variant data for second center
    const trafficData2 = trafficData.map(d => ({ ...d, in: d.in * 0.8, out: d.out * 1.2 }));

    // Calculate Totals
    const totalServers = [...kimcheonServerData, ...trafficServerData].reduce((acc, cur) => acc + cur.value, 0);
    const totalCameras = [...kimcheonCameraData, ...trafficCameraData].reduce((acc, cur) => acc + cur.value, 0);

    const statData = [
        { title: '전체 서버', value: totalServers, unit: '대', icon: Server, color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'CCTV 카메라', value: totalCameras, unit: '대', icon: Video, color: 'text-green-600', bg: 'bg-green-50' },
        { title: '스토리지', value: '37', unit: '%', icon: HardDrive, color: 'text-orange-600', bg: 'bg-orange-50' },
        { title: '네트워크', value: '4.5', unit: 'GB/s', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
    ];

    return (
        <div className="dashboard-container !p-6 !bg-gray-50 h-full overflow-y-auto">
            {/* Header */}
            <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800">통합 관제 대시보드</h2>
                <p className="text-sm text-gray-500 mt-1">실시간 시스템 상태 및 이벤트 모니터링</p>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {statData.map((item, idx) => <StatCard key={idx} item={item} />)}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
                {/* Status Column (Left) */}
                <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <LocationStatusCard
                        title="김천 본사"
                        serverData={kimcheonServerData}
                        cameraData={kimcheonCameraData}
                        trafficData={trafficData}
                    />
                    <LocationStatusCard
                        title="교통 센터"
                        serverData={trafficServerData}
                        cameraData={trafficCameraData}
                        trafficData={trafficData2}
                    />
                </div>

                {/* Activity Feed (Right) */}
                <div className="lg:col-span-3 flex flex-col">
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-full max-h-[800px] flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-gray-800">최근 알림 로그</h3>
                            <span className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded-full font-medium">Live</span>
                        </div>
                        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-1">
                            {recentActivities.map(item => <ActivityItem key={item.id} item={item} />)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
