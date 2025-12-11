
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { LayoutDashboard, Bell, Settings, Server, Video, Activity, Wifi } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- Mock Data Reuse ---
const serverStatus = [
    { name: '정상', value: 10, color: '#22c55e' }, // green-500
    { name: '장애', value: 4, color: '#ef4444' },  // red-500
    { name: '대기', value: 2, color: '#94a3b8' },  // slate-400
];

const cameraStatus = [
    { name: '정상', value: 225, color: '#3b82f6' }, // blue-500
    { name: '장애', value: 17, color: '#ef4444' },  // red-500
];

// Location Specific Data (Mocked for visual match)
const kimcheonServers = [
    { name: '정상', value: 12, color: '#10B981' },
    { name: '장애', value: 0, color: '#EF4444' },
];
const kimcheonCameras = [
    { name: '정상', value: 157, color: '#3b82f6' },
    { name: '장애', value: 5, color: '#EF4444' },
];

const trafficServers = [
    { name: '정상', value: 8, color: '#10B981' },
    { name: '장애', value: 0, color: '#EF4444' },
];
const trafficCameras = [
    { name: '정상', value: 85, color: '#3b82f6' },
    { name: '장애', value: 15, color: '#EF4444' },
];


const networkData = Array.from({ length: 15 }, (_, i) => ({
    time: `17:28:${12 + i * 2}`,
    value: 20 + Math.random() * 15
}));

// --- Components ---

const DonutWithText = ({ data, total, title, color, size = 'large' }: any) => {
    // Adjusted sizes for better fit
    const outerRadius = size === 'large' ? 70 : 50;
    const innerRadius = size === 'large' ? 55 : 40;

    return (
        <div className="flex flex-col items-center justify-center h-full">
            {title && <h4 className="text-sm font-medium text-slate-500 mb-2">{title}</h4>}
            <div className="relative" style={{ width: outerRadius * 2, height: outerRadius * 2 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={innerRadius}
                            outerRadius={outerRadius}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-2xl font-bold text-slate-800">{total}</span>
                    <span className="text-xs text-slate-400">대</span>
                </div>
            </div>
            <div className="flex gap-3 mt-2">
                {data.map((d: any, i: number) => (
                    <div key={i} className="flex items-center gap-1 text-[10px] text-slate-500">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: d.color }}></span>
                        {d.name} {d.value}
                    </div>
                ))}
            </div>
        </div>
    );
};

const GaugeChart = ({ value, label, color }: { value: number, label: string, color: string }) => {
    const data = [
        { value: value, color: color },
        { value: 100 - value, color: '#e2e8f0' } // slate-200 background
    ];

    return (
        <div className="flex flex-col items-center justify-center h-full">
            <h4 className="text-[11px] font-semibold text-slate-600 mb-1">{label}</h4>
            <div className="relative w-24 h-24">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            startAngle={180}
                            endAngle={0}
                            innerRadius={35}
                            outerRadius={45}
                            stroke="none"
                            dataKey="value"
                        >
                            <Cell fill={color} />
                            <Cell fill="#f1f5f9" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center -mt-3">
                    <span className="text-lg font-bold text-slate-800">{value}%</span>
                </div>
            </div>
        </div>
    );
};

const LocationPanel = ({ title, icon: Icon, colorClass, serverData, cameraData }: any) => {
    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col h-full">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-2 shrink-0">
                <Icon className={colorClass} size={18} />
                <h3 className={`text-base font-bold ${colorClass}`}>{title}</h3>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-2">
                {/* Row 1: Donuts */}
                <div className="flex justify-around items-center flex-1">
                    <DonutWithText data={serverData} total={serverData.reduce((a: any, b: any) => a + b.value, 0)} title="서버" size="medium" />
                    <DonutWithText data={cameraData} total={cameraData.reduce((a: any, b: any) => a + b.value, 0)} title="카메라" size="medium" />
                </div>

                {/* Row 2: Gauges */}
                <div className="flex justify-around bg-slate-50 rounded-xl p-2 shrink-0 h-32">
                    <GaugeChart value={Math.floor(45 + Math.random() * 20)} label="CPU 사용률" color="#10B981" />
                    <GaugeChart value={Math.floor(55 + Math.random() * 20)} label="Memory 사용률" color="#10B981" />
                </div>

                {/* Row 3: Network */}
                <div className="h-24 shrink-0">
                    <h4 className="text-[11px] font-semibold text-slate-500 mb-1">네트워크 트래픽</h4>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={networkData}>
                            <Line type="monotone" dataKey="value" stroke={title.includes('김천') ? '#10B981' : '#3b82f6'} strokeWidth={2} dot={false} />
                            <XAxis dataKey="time" hide />
                            <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const Design3 = () => {
    const navigate = useNavigate();

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-800">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
                <div className="h-16 flex items-center px-6 border-b border-slate-100 shrink-0">
                    <img src="/ci.svg" alt="logo" className="h-5 mr-2" />
                    <span className="font-bold text-lg text-slate-800">한국도로공사</span>
                </div>
                <div className="p-4 space-y-1">
                    <div className="text-xs font-semibold text-slate-400 mb-2 px-2">MENU</div>
                    <button className="w-full flex items-center gap-3 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium">
                        <LayoutDashboard size={18} /> 시스템 현황
                    </button>
                    <button onClick={() => navigate('/design2')} className="w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors">
                        <Activity size={18} /> 서버별 현황
                    </button>
                    <button onClick={() => navigate('/design2/cctv-view')} className="w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors">
                        <Video size={18} /> 영상 보기
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden">
                {/* Header */}
                <header className="h-14 bg-white border-b border-slate-200 flex justify-between items-center px-6 shrink-0">
                    <h2 className="text-lg font-bold">서버 모니터링</h2>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span> 시스템 정상
                        </span>
                        <button className="p-2 text-slate-400 hover:text-slate-600"><Bell size={20} /></button>
                    </div>
                </header>

                {/* Dashboard Content - Flexible Layout */}
                <div className="flex-1 p-6 flex flex-col gap-6 min-h-0">

                    {/* Top: Total System (Fixed Height or Flex Basis) */}
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 h-1/3 min-h-[220px]">
                        <h3 className="text-base font-bold text-slate-800 mb-2">전체 시스템</h3>
                        <div className="flex justify-around items-center h-[calc(100%-2rem)]">
                            <div className="flex-1 border-r border-slate-100 h-full flex items-center justify-center">
                                <DonutWithText
                                    data={serverStatus}
                                    total="16"
                                    title="전체 서버"
                                    size="large"
                                />
                            </div>
                            <div className="flex-1 h-full flex items-center justify-center">
                                <DonutWithText
                                    data={cameraStatus}
                                    total="242"
                                    title="전체 카메라"
                                    size="large"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Bottom Split (Fills remaining height) */}
                    <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
                        <LocationPanel
                            title="김천 본사"
                            icon={LayoutDashboard}
                            colorClass="text-indigo-600"
                            serverData={kimcheonServers}
                            cameraData={kimcheonCameras}
                        />
                        <LocationPanel
                            title="교통 센터"
                            icon={Activity}
                            colorClass="text-rose-600"
                            serverData={trafficServers}
                            cameraData={trafficCameras}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Design3;
