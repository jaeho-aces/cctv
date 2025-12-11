
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
    PieChart, Pie, Cell, BarChart, Bar, LabelList
} from 'recharts';
import { Activity, Server, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import '../../../styles/design2.css';

// --- Mock Data (Synced with Design 1) ---
const kimcheonServerData = [
    { name: '정상', value: 72, color: 'bg-emerald-500', rechartsColor: '#10B981' },
    { name: '장애', value: 3, color: 'bg-red-500', rechartsColor: '#EF4444' },
    { name: '유휴', value: 3, color: 'bg-amber-500', rechartsColor: '#F59E0B' },
];

const trafficServerData = [
    { name: '정상', value: 46, color: 'bg-emerald-500', rechartsColor: '#10B981' },
    { name: '장애', value: 2, color: 'bg-red-500', rechartsColor: '#EF4444' },
    { name: '유휴', value: 3, color: 'bg-amber-500', rechartsColor: '#F59E0B' },
];

const kimcheonCameraData = { normal: 412, error: 15, total: 427 };
const trafficCameraData = { normal: 248, error: 9, total: 257 };

const trafficData = Array.from({ length: 12 }, (_, i) => ({
    time: `${i * 2}:00`,
    in: 50 + Math.random() * 50,
    out: 30 + Math.random() * 40,
}));

// Mock variant data for second center traffic
const trafficData2 = trafficData.map(d => ({ ...d, in: d.in * 0.8, out: d.out * 1.2 }));

// Merge traffic for global view
const globalTrafficData = trafficData.map((d, i) => ({
    time: d.time,
    totalIn: d.in + trafficData2[i].in,
    totalOut: d.out + trafficData2[i].out
}));

// --- Components ---

// 1. Donut Chart for Server Status
const ServerDonut = ({ data, total }: { data: typeof kimcheonServerData, total: number }) => {
    const chartData = data.map(item => ({
        name: item.name,
        value: item.value,
        color: item.rechartsColor
    }));

    return (
        <div className="relative w-40 h-40 flex items-center justify-center">
            {/* Glow */}
            <div className="absolute w-24 h-24 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none"></div>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                        startAngle={90}
                        endAngle={-270}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-white drop-shadow-md">{total}</span>
                <span className="text-xs text-slate-400">Servers</span>
            </div>
        </div>
    );
};

// 2. Stacked Bar for Camera Status
const CameraStatusBar = ({ normal, error, total }: { normal: number, error: number, total: number }) => {
    const chartData = [{
        name: 'status',
        normal: normal,
        error: error
    }];

    return (
        <div className="w-full flex flex-col gap-2">
            <div className="h-8 w-full bg-slate-800/50 rounded-lg overflow-hidden relative border border-slate-700/50">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                        <XAxis type="number" hide domain={[0, total]} />
                        <YAxis type="category" dataKey="name" hide />
                        <Tooltip cursor={false} contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff' }} />
                        <Bar dataKey="normal" stackId="a" fill="#10B981" animationDuration={1000} />
                        <Bar dataKey="error" stackId="a" fill="#EF4444" animationDuration={1000} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="flex justify-between text-xs text-slate-400 px-1">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>정상 {normal}</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span>장애 {error}</span>
            </div>
        </div>
    );
};


const Dashboard = () => {
    return (
        <div className="d2-content flex flex-col h-full !gap-6 !p-6 overflow-hidden">

            {/* Row 1: Network Traffic Monitoing (Wide) */}
            <div className="flex-none h-[35%] w-full">
                <div className="d2-card h-full flex flex-col">
                    <div className="d2-card-header mb-2 flex justify-between items-center w-full">
                        <span>실시간 통합 네트워크 트래픽</span>
                        <div className="flex gap-4 text-xs font-normal opacity-70">
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div>수신 (Inbound)</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500"></div>송신 (Outbound)</span>
                        </div>
                    </div>
                    <div className="flex-1 min-h-0 w-full px-2 pb-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={globalTrafficData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gradIn" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gradOut" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }} />
                                <Area type="monotone" dataKey="totalIn" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#gradIn)" animationDuration={1500} />
                                <Area type="monotone" dataKey="totalOut" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#gradOut)" animationDuration={1500} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Row 2: Centers & High Load Servers */}
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Col 1: Kimcheon Center */}
                <div className="d2-card flex flex-col">
                    <div className="d2-card-header !bg-indigo-500/10 !border-indigo-500/20 !text-indigo-200">김천 본사</div>

                    <div className="flex-1 flex flex-col justify-around px-4">
                        {/* Server Section (Pie Chart) */}
                        <div className="flex items-center gap-6 mb-4">
                            <ServerDonut data={kimcheonServerData} total={78} />
                            <div className="flex flex-col gap-2">
                                <h4 className="text-slate-300 font-medium text-sm">변환/분배 서버</h4>
                                <div className="text-2xl font-bold text-white">72 <span className="text-sm text-slate-500 font-normal">/ 78</span></div>
                                <div className="flex flex-wrap gap-2 text-xs">
                                    <span className="text-emerald-400 font-medium bg-emerald-500/10 px-2 py-1 rounded">정상 72</span>
                                    <span className="text-red-400 font-medium bg-red-500/10 px-2 py-1 rounded">장애 3</span>
                                    <span className="text-amber-400 font-medium bg-amber-500/10 px-2 py-1 rounded">대기 3</span>
                                </div>
                            </div>
                        </div>

                        <div className="w-full h-px bg-slate-700/50 my-2"></div>

                        {/* Camera Section (Stacked Bar) */}
                        <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-end">
                                <h4 className="text-slate-300 font-medium text-sm">CCTV 카메라</h4>
                                <span className="text-xs text-slate-500">Total: {kimcheonCameraData.total}</span>
                            </div>
                            <CameraStatusBar {...kimcheonCameraData} />
                        </div>
                    </div>
                </div>

                {/* Col 2: Traffic Center */}
                <div className="d2-card flex flex-col">
                    <div className="d2-card-header !bg-cyan-500/10 !border-cyan-500/20 !text-cyan-200">교통 센터</div>

                    <div className="flex-1 flex flex-col justify-around px-4">
                        {/* Server Section (Pie Chart) */}
                        <div className="flex items-center gap-6 mb-4">
                            <ServerDonut data={trafficServerData} total={51} />
                            <div className="flex flex-col gap-2">
                                <h4 className="text-slate-300 font-medium text-sm">변환/분배 서버</h4>
                                <div className="text-2xl font-bold text-white">46 <span className="text-sm text-slate-500 font-normal">/ 51</span></div>
                                <div className="flex flex-wrap gap-2 text-xs">
                                    <span className="text-emerald-400 font-medium bg-emerald-500/10 px-2 py-1 rounded">정상 46</span>
                                    <span className="text-red-400 font-medium bg-red-500/10 px-2 py-1 rounded">장애 2</span>
                                    <span className="text-amber-400 font-medium bg-amber-500/10 px-2 py-1 rounded">대기 3</span>
                                </div>
                            </div>
                        </div>

                        <div className="w-full h-px bg-slate-700/50 my-2"></div>

                        {/* Camera Section (Stacked Bar) */}
                        <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-end">
                                <h4 className="text-slate-300 font-medium text-sm">CCTV 카메라</h4>
                                <span className="text-xs text-slate-500">Total: {trafficCameraData.total}</span>
                            </div>
                            <CameraStatusBar {...trafficCameraData} />
                        </div>
                    </div>
                </div>

                {/* Col 3: High Load Servers (Replaces Activity Feed) */}
                <div className="d2-card flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                        <div className="d2-card-header !mb-0">실시간 부하 상위 서버</div>
                        <span className="flex h-2 w-2 relative">
                            <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>
                    </div>
                    <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-3 mt-4">
                        {[
                            { name: 'Media-SV-01', ip: '192.168.1.101', cpu: 92, mem: 88, loc: 'KC' },
                            { name: 'Storage-05', ip: '192.168.1.135', cpu: 45, mem: 91, loc: 'KC' },
                            { name: 'Media-SV-03', ip: '192.168.1.103', cpu: 89, mem: 62, loc: 'KC' },
                            { name: 'Gateway-TC-01', ip: '192.168.2.101', cpu: 78, mem: 45, loc: 'TC' },
                            { name: 'Analysis-02', ip: '192.168.1.200', cpu: 76, mem: 72, loc: 'KC' },
                            { name: 'DB-Main-01', ip: '192.168.1.150', cpu: 65, mem: 82, loc: 'KC' },
                        ].map((server, idx) => (
                            <div key={idx} className="bg-slate-800/50 rounded-lg p-3 border border-white/5 hover:border-white/10 transition-colors">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-bold text-slate-200">{server.name}</span>
                                    <span className="text-[10px] text-slate-500 font-mono bg-slate-900 px-1.5 py-0.5 rounded">{server.ip}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="flex flex-col gap-1">
                                        <div className="flex justify-between text-[10px] text-slate-400">
                                            <span>CPU</span>
                                            <span className={`${server.cpu > 80 ? 'text-red-400' : 'text-slate-300'}`}>{server.cpu}%</span>
                                        </div>
                                        <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                            <div style={{ width: `${server.cpu}%` }} className={`h-full rounded-full ${server.cpu > 80 ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <div className="flex justify-between text-[10px] text-slate-400">
                                            <span>MEM</span>
                                            <span className={`${server.mem > 80 ? 'text-red-400' : 'text-slate-300'}`}>{server.mem}%</span>
                                        </div>
                                        <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                            <div style={{ width: `${server.mem}%` }} className={`h-full rounded-full ${server.mem > 80 ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
