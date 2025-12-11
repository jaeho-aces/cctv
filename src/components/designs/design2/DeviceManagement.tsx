
import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Filter, Monitor, Server, AlertCircle, CheckCircle, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import '../../../styles/design2.css';

// --- Mock Data ---
const generateMockDevices = (count: number) => {
    const hqs = ['김천 본사', '교통 센터', '서울 영업소', '부산 영업소'];
    const statuses = ['active', 'active', 'active', 'warning', 'error'];

    return Array.from({ length: count }, (_, i) => ({
        id: `DEV-${2024000 + i}`,
        hq: hqs[Math.floor(Math.random() * hqs.length)],
        ip: `192.168.10.${100 + i}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        resolution: '1920x1080',
        fps: 30,
        lastChecked: '2024-12-11 14:30:00',
        registered: '2024-01-15'
    }));
};

const devices = generateMockDevices(125); // Increased count to demonstrate pagination better

// --- Components ---

const StatusBadge = ({ status }: { status: string }) => {
    const styles = status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
        status === 'warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
            'bg-red-500/10 text-red-400 border-red-500/20';
    return (
        <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${styles}`}>
            {status.toUpperCase()}
        </span>
    );
};

const SummaryCard = ({ title, count, type }: { title: string, count: number, type: 'total' | 'active' | 'warning' }) => {
    const colorClass = type === 'total' ? 'text-indigo-400' : type === 'active' ? 'text-emerald-400' : 'text-amber-400';
    const bgClass = type === 'total' ? 'bg-indigo-500/10' : type === 'active' ? 'bg-emerald-500/10' : 'bg-amber-500/10';
    const borderClass = type === 'total' ? 'border-indigo-500/20' : type === 'active' ? 'border-emerald-500/20' : 'border-amber-500/20';

    return (
        <div className={`flex items-center gap-4 p-4 rounded-xl border ${borderClass} ${bgClass} backdrop-blur-sm flex-1`}>
            <div className={`p-3 rounded-lg ${type === 'total' ? 'bg-indigo-500/20' : type === 'active' ? 'bg-emerald-500/20' : 'bg-amber-500/20'}`}>
                {type === 'total' ? <Monitor className={colorClass} size={24} /> :
                    type === 'active' ? <CheckCircle className={colorClass} size={24} /> :
                        <AlertCircle className={colorClass} size={24} />}
            </div>
            <div>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{title}</p>
                <p className={`text-2xl font-bold ${colorClass}`}>{count}</p>
            </div>
        </div>
    );
};

const DeviceManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTab, setSelectedTab] = useState('channel');

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12; // Adjusted to fit nicely on screen without scroll

    // Derived Data
    const totalCount = devices.length;
    const activeCount = devices.filter(d => d.status === 'active').length;
    const warningCount = devices.filter(d => d.status !== 'active').length;

    const filteredData = devices.filter(d =>
        d.id.includes(searchTerm) || d.hq.includes(searchTerm) || d.ip.includes(searchTerm)
    );

    // Pagination Logic
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    return (
        <div className="d2-content flex flex-col h-full !gap-6 !p-6 overflow-hidden">

            {/* 1. Summary Section */}
            <div className="flex gap-4">
                <SummaryCard title="Total Devices" count={totalCount} type="total" />
                <SummaryCard title="Active Status" count={activeCount} type="active" />
                <SummaryCard title="Issues / Warnings" count={warningCount} type="warning" />
            </div>

            {/* 2. Main Content Card */}
            <div className="flex-1 flex flex-col bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-md overflow-hidden shadow-2xl">

                {/* Tabs & Toolbar */}
                <div className="p-4 border-b border-white/5 bg-slate-900/50 flex flex-col gap-4">

                    {/* Horizontal Pill Tabs */}
                    <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                        {['영상변환 채널정보', '가상서버 정보', '미디어 정보', '장치 버전 관리'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setSelectedTab(tab)}
                                className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all
                                    ${selectedTab === tab
                                        ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                                        : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Controls */}
                    <div className="flex justify-between items-center gap-4">
                        <div className="flex items-center gap-3 flex-1">
                            <div className="relative group max-w-md w-full">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-slate-300 transition-colors" size={16} />
                                <input
                                    type="text"
                                    placeholder="장치 ID, IP, 본부명 검색"
                                    value={searchTerm}
                                    onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                                    className="bg-slate-800 w-full text-sm text-white pl-10 pr-4 py-2.5 rounded-lg border border-slate-700 focus:border-indigo-500 focus:outline-none transition-all"
                                />
                            </div>
                            <button className="p-2.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-400 hover:text-white hover:border-slate-500 transition-all">
                                <Filter size={16} />
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg hover:shadow-indigo-500/25">
                                <Plus size={14} /> 신규 등록
                            </button>
                            <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Data Grid with Fixed Height/Page */}
                <div className="flex-1 overflow-hidden relative">
                    <table className="w-full text-left border-collapse table-fixed">
                        <thead className="bg-white/5 border-b border-white/5">
                            <tr>
                                <th className="p-4 w-[15%] text-[11px] font-semibold text-slate-400 uppercase">ID</th>
                                <th className="p-4 w-[15%] text-[11px] font-semibold text-slate-400 uppercase">본부</th>
                                <th className="p-4 w-[20%] text-[11px] font-semibold text-slate-400 uppercase">IP 주소</th>
                                <th className="p-4 w-[10%] text-[11px] font-semibold text-slate-400 uppercase">해상도</th>
                                <th className="p-4 w-[10%] text-[11px] font-semibold text-slate-400 uppercase">FPS</th>
                                <th className="p-4 w-[15%] text-[11px] font-semibold text-slate-400 uppercase">최종 확인</th>
                                <th className="p-4 w-[10%] text-[11px] font-semibold text-slate-400 uppercase">상태</th>
                                <th className="p-4 w-[5%] text-[11px] font-semibold text-slate-400 uppercase">관리</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {paginatedData.map((device, idx) => (
                                <tr key={idx} className="hover:bg-white/5 transition-colors group">
                                    <td className="p-3 text-sm font-medium text-slate-200 group-hover:text-white truncate">{device.id}</td>
                                    <td className="p-3 text-sm text-slate-400 truncate">{device.hq}</td>
                                    <td className="p-3 text-xs font-mono text-slate-500 group-hover:text-slate-300 truncate">{device.ip}</td>
                                    <td className="p-3 text-xs text-slate-400">{device.resolution}</td>
                                    <td className="p-3 text-xs text-slate-400">{device.fps}</td>
                                    <td className="p-3 text-xs text-slate-500">{device.lastChecked}</td>
                                    <td className="p-3">
                                        <StatusBadge status={device.status} />
                                    </td>
                                    <td className="p-3">
                                        <button className="p-1 hover:bg-white/10 rounded text-slate-500 hover:text-white transition-colors">
                                            <MoreHorizontal size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {/* Empty State / Spacer if needed to keep height consistent */}
                            {paginatedData.length < itemsPerPage && Array.from({ length: itemsPerPage - paginatedData.length }).map((_, i) => (
                                <tr key={`empty-${i}`} className="opacity-0 pointer-events-none">
                                    <td className="p-3" colSpan={8}>&nbsp;</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                <div className="p-3 border-t border-white/5 bg-slate-900/50 flex justify-between items-center text-xs text-slate-500">
                    <span>Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} items</span>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-slate-300"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        <span className="text-slate-300">Page {currentPage} of {totalPages}</span>

                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-slate-300"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DeviceManagement;
