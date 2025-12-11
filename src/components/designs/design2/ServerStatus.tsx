
import { useState } from 'react';
import { Server, Cpu, HardDrive, Network, Clock, AlertTriangle, CheckCircle, AlertCircle, Search, Activity, ChevronDown, ChevronUp } from 'lucide-react';
import '../../../styles/design2.css';

// --- Mock Data Generator (Same logic as Design 1 but cleaner implementation) ---
const generateServerData = () => {
    const serverTypes = ['Media', 'Storage', 'Backup', 'Auth', 'Gateway', 'DB', 'Web', 'API'];
    const statuses = ['normal', 'normal', 'normal', 'normal', 'warning', 'error'];

    const createServer = (idBase: number, location: string, prefix: string) => {
        const typeIndex = (idBase) % serverTypes.length;
        const sType = serverTypes[typeIndex];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        // Higher load for errors/warnings
        const loadFactor = status === 'error' ? 80 : status === 'warning' ? 60 : 20;

        return {
            id: idBase,
            name: `${sType}-${prefix}-${String(Math.floor(idBase / 8) + 1).padStart(2, '0')}`,
            location,
            ip: `10.0.${location === 'Kimcheon' ? '1' : '2'}.${idBase}`,
            status,
            uptime: `${Math.floor(Math.random() * 100)}d ${Math.floor(Math.random() * 24)}h`,
            cpu: loadFactor + Math.floor(Math.random() * 20),
            memory: loadFactor + Math.floor(Math.random() * 20),
            disk: 20 + Math.floor(Math.random() * 60),
            network: Math.floor(Math.random() * 500)
        };
    };

    const servers = [];
    for (let i = 1; i <= 78; i++) servers.push(createServer(i, 'Kimcheon', 'KC'));
    for (let i = 1; i <= 51; i++) servers.push(createServer(i + 78, 'Traffic', 'TC'));
    return servers;
};

const servers = generateServerData();

// --- Components ---

const MetricBar = ({ value, color }: { value: number, color: string }) => (
    <div className="flex items-center gap-2 w-32">
        <div className="flex-1 h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
            <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${value}%`, backgroundColor: value > 80 ? '#EF4444' : color }}
            ></div>
        </div>
        <span className={`text-[10px] w-8 text-right font-mono ${value > 80 ? 'text-red-400' : 'text-slate-400'}`}>{value}%</span>
    </div>
);

const ServerListItem = ({ server }: { server: typeof servers[0] }) => {
    const statusColor = server.status === 'error' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
        server.status === 'warning' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
            'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';

    const statusDot = server.status === 'error' ? 'bg-red-500' :
        server.status === 'warning' ? 'bg-amber-500' : 'bg-emerald-500';

    return (
        <div className="group flex items-center p-3 hover:bg-white/5 border-b border-white/5 last:border-0 transition-colors">
            {/* Status & Name */}
            <div className="w-[20%] flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${statusDot} ${server.status === 'error' ? 'animate-pulse' : ''}`}></div>
                <div>
                    <div className="text-sm font-medium text-slate-200 group-hover:text-white">{server.name}</div>
                    <div className="text-[10px] text-slate-500">{server.location}</div>
                </div>
            </div>

            {/* IP Address */}
            <div className="w-[15%] text-xs text-slate-400 font-mono">
                {server.ip}
            </div>

            {/* Metrics */}
            <div className="w-[35%] flex items-center gap-6">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-slate-500">CPU</span>
                    <MetricBar value={server.cpu} color="#3B82F6" />
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-slate-500">Memory</span>
                    <MetricBar value={server.memory} color="#10B981" />
                </div>
            </div>

            {/* Network & Uptime */}
            <div className="w-[20%] flex flex-col gap-1 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                    <Network size={12} className="text-slate-600" />
                    <span>{server.network} Mbps</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Clock size={12} className="text-slate-600" />
                    <span>{server.uptime}</span>
                </div>
            </div>

            {/* Action/Status Badge */}
            <div className="w-[10%] flex justify-end">
                <span className={`px-2 py-1 rounded text-[10px] font-medium border ${statusColor}`}>
                    {server.status.toUpperCase()}
                </span>
            </div>
        </div>
    );
};

const ServerStatus = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState<'all' | 'Kimcheon' | 'Traffic'>('all');
    const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);

    const filtered = servers.filter(s => {
        const matchLoc = filter === 'all' || s.location === filter;
        const matchSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.ip.includes(searchTerm);
        return matchLoc && matchSearch;
    });

    // Simple sorting handler (for demonstration)
    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    return (
        <div className="d2-content flex flex-col h-full !gap-6 !p-6 overflow-hidden">
            {/* Header Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-white/5 backdrop-blur-md">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-indigo-500 rounded-lg shadow-lg shadow-indigo-500/20">
                        <Activity className="text-white" size={20} />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white">서버 리소스 모니터링</h2>
                        <p className="text-xs text-slate-400">실시간 인프라 상태 목록</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-slate-300 transition-colors" size={16} />
                        <input
                            type="text"
                            placeholder="서버명 / IP 검색..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="bg-slate-800 text-sm text-white pl-10 pr-4 py-2 rounded-lg border border-slate-700 focus:border-indigo-500 focus:outline-none transition-all w-64"
                        />
                    </div>
                    <div className="h-8 w-px bg-slate-700 mx-2"></div>
                    <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
                        {['all', 'Kimcheon', 'Traffic'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f as any)}
                                className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${filter === f ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                                {f === 'all' ? '전체' : f === 'Kimcheon' ? '김천 본사' : '교통 센터'}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* List Container */}
            <div className="flex-1 overflow-hidden flex flex-col bg-slate-900/40 border border-white/5 rounded-xl backdrop-blur-sm">

                {/* Table Header */}
                <div className="flex items-center p-3 border-b border-white/10 bg-slate-900/50 text-xs font-medium text-slate-400">
                    <div className="w-[20%] pl-8 cursor-pointer hover:text-white flex items-center gap-1" onClick={() => handleSort('name')}>
                        서버명 / 위치 {sortConfig?.key === 'name' && (sortConfig.direction === 'asc' ? <ChevronUp size={10} /> : <ChevronDown size={10} />)}
                    </div>
                    <div className="w-[15%] cursor-pointer hover:text-white" onClick={() => handleSort('ip')}>IP 주소</div>
                    <div className="w-[35%]">리소스 사용률 (CPU / MEM)</div>
                    <div className="w-[20%]">네트워크 / 가동시간</div>
                    <div className="w-[10%] text-right pr-2">상태</div>
                </div>

                {/* Scrollable List */}
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {filtered.map(server => (
                        <ServerListItem key={server.id} server={server} />
                    ))}
                </div>

            </div>
        </div>
    );
};

export default ServerStatus;
