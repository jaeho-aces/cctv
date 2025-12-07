import { useState, useEffect } from 'react';
import {
    Cloud,
    LayoutGrid,
    HardDrive,
    BarChart2,
    Users,
    Bell,
    Server,
    Activity,
    Cpu,
    Network,
    List,
    Box,
    MoreHorizontal,
    Video,
    ChevronDown,
    ChevronRight,
    Folder,
    Plus,
    Settings
} from 'lucide-react';
import '../../styles/design3.css';
import { generateServerData, mockTreeData, type ServerMetric, type TreeNode } from '../../data/mockData';

// --- Components ---

const ProgressBar = ({ value, colorClass }: { value: number; colorClass: string }) => (
    <div className="d3-progress-bg">
        <div className={`d3-progress-fill ${colorClass}`} style={{ width: `${value}%` }}></div>
    </div>
);

const StatusChip = ({ status }: { status: string }) => {
    if (status === 'critical') {
        return (
            <span className="d3-chip d3-chip-red">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                Critical
            </span>
        );
    }
    if (status === 'warning') {
        return (
            <span className="d3-chip d3-chip-orange">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                Warning
            </span>
        );
    }
    return (
        <span className="d3-chip d3-chip-green">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            Running
        </span>
    );
};

const TreeItem = ({ node, level, onToggle }: { node: TreeNode; level: number; onToggle: (id: string) => void }) => {
    const isFolder = node.children && node.children.length > 0;

    return (
        <div>
            <div
                className="d3-tree-item"
                style={{
                    paddingLeft: `${level * 12 + 12}px`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    color: '#4b5563',
                    fontSize: '0.875rem'
                }}
                onClick={() => isFolder && onToggle(node.id)}
            >
                {isFolder && (
                    <span style={{ display: 'flex' }}>
                        {node.isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </span>
                )}
                {!isFolder && <span style={{ width: '14px' }}></span>}

                {node.type === 'server' && <Server size={14} className="text-blue-600" />}
                {node.type === 'region' && <Folder size={14} className="text-orange-600" />}
                {node.type === 'camera' && <Video size={14} className="text-green-600" />}

                <span className={node.type === 'camera' ? 'text-gray-500' : 'font-medium'}>{node.label}</span>
            </div>
            {node.isOpen && node.children && (
                <div>
                    {node.children.map(child => (
                        <TreeItem key={child.id} node={child} level={level + 1} onToggle={onToggle} />
                    ))}
                </div>
            )}
        </div>
    );
};

// --- Main Component ---

const Design3 = () => {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'cctv'>('dashboard');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [servers] = useState<ServerMetric[]>(generateServerData(12));
    const [treeData, setTreeData] = useState(mockTreeData);
    const [gridSize, setGridSize] = useState(2);

    const toggleNode = (id: string) => {
        const toggleRecursive = (nodes: TreeNode[]): TreeNode[] => {
            return nodes.map(node => {
                if (node.id === id) {
                    return { ...node, isOpen: !node.isOpen };
                }
                if (node.children) {
                    return { ...node, children: toggleRecursive(node.children) };
                }
                return node;
            });
        };
        setTreeData(toggleRecursive(treeData));
    };

    const getProgressColor = (val: number) => {
        if (val > 85) return 'bg-red-500';
        if (val > 60) return 'bg-orange-500';
        return 'bg-blue-500';
    };

    return (
        <div className="d3-container">
            {/* Sidebar */}
            <aside className="d3-sidebar">
                <div className="d3-sidebar-header">
                    <div className="d3-logo">
                        <div className="bg-blue-500 text-white p-1.5 rounded-lg">
                            <Cloud size={20} />
                        </div>
                        <span>CloudDash</span>
                    </div>
                </div>

                <nav className="d3-nav">
                    <div className="d3-nav-section">Menu</div>
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); setActiveTab('dashboard'); }}
                        className={`d3-nav-item ${activeTab === 'dashboard' ? 'active' : 'inactive'}`}
                    >
                        <LayoutGrid size={20} />
                        <span>대시보드</span>
                    </a>
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); setActiveTab('cctv'); }}
                        className={`d3-nav-item ${activeTab === 'cctv' ? 'active' : 'inactive'}`}
                    >
                        <Video size={20} />
                        <span>CCTV 영상</span>
                    </a>
                    <a href="#" className="d3-nav-item inactive">
                        <BarChart2 size={20} />
                        <span>분석</span>
                    </a>

                    <div className="d3-nav-section">Settings</div>
                    <a href="#" className="d3-nav-item inactive">
                        <Users size={20} />
                        <span>팀 관리</span>
                    </a>
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <button className="flex items-center gap-3 w-full p-2 hover:bg-gray-50 rounded-lg transition">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 text-white flex items-center justify-center text-xs font-bold">
                            JS
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-semibold text-gray-800">James Smith</p>
                            <p className="text-xs text-gray-400">Pro Plan</p>
                        </div>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="d3-main">
                {/* Header */}
                <header className="d3-header">
                    <h2 className="text-xl font-bold text-gray-800">
                        {activeTab === 'dashboard' ? '서버 모니터링' : 'CCTV 모니터링'}
                    </h2>
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            시스템 정상
                        </span>
                        <div className="h-8 w-px bg-gray-200"></div>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition">
                            <Bell size={20} />
                        </button>
                    </div>
                </header>

                {/* Content Body */}
                <div className="d3-content">
                    {activeTab === 'dashboard' ? (
                        <div className="max-w-7xl mx-auto space-y-8 w-full">
                            {/* KPI Cards */}
                            <div className="d3-stats-grid">
                                <div className="d3-card">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-gray-500 text-sm font-medium">총 서버</span>
                                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                            <Server size={20} />
                                        </div>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <h3 className="text-3xl font-bold text-gray-800">12</h3>
                                        <span className="text-sm text-green-600 font-medium">+2 new</span>
                                    </div>
                                </div>
                                <div className="d3-card">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-gray-500 text-sm font-medium">가동률</span>
                                        <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                            <Activity size={20} />
                                        </div>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <h3 className="text-3xl font-bold text-gray-800">98.5%</h3>
                                        <span className="text-sm text-gray-400">last 24h</span>
                                    </div>
                                </div>
                                <div className="d3-card">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-gray-500 text-sm font-medium">평균 부하</span>
                                        <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                                            <Cpu size={20} />
                                        </div>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <h3 className="text-3xl font-bold text-gray-800">42%</h3>
                                        <span className="text-sm text-red-500 font-medium">↑ 5%</span>
                                    </div>
                                </div>
                                <div className="d3-card">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-gray-500 text-sm font-medium">네트워크</span>
                                        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                                            <Network size={20} />
                                        </div>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <h3 className="text-3xl font-bold text-gray-800">1.2<span className="text-lg text-gray-500 font-normal">GB/s</span></h3>
                                    </div>
                                </div>
                            </div>

                            {/* Action Bar */}
                            <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center gap-4">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">인스턴스 현황</h3>
                                    <p className="text-sm text-gray-500 mt-1">실시간 리소스 사용량을 모니터링합니다.</p>
                                </div>
                                <div className="d3-toggle-group">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`d3-toggle-btn ${viewMode === 'grid' ? 'active' : 'inactive'}`}
                                    >
                                        <LayoutGrid size={16} />
                                        Grid
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`d3-toggle-btn ${viewMode === 'list' ? 'active' : 'inactive'}`}
                                    >
                                        <List size={16} />
                                        List
                                    </button>
                                </div>
                            </div>

                            {/* Grid View */}
                            {viewMode === 'grid' && (
                                <div className="d3-server-grid">
                                    {servers.map(server => (
                                        <div key={server.id} className="d3-server-card group">
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                        <Server size={20} />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-gray-800 text-sm">{server.name}</h4>
                                                        <p className="text-xs text-gray-400 font-mono">{server.ip}</p>
                                                    </div>
                                                </div>
                                                <button className="text-gray-300 hover:text-gray-600"><MoreHorizontal size={20} /></button>
                                            </div>

                                            <div className="space-y-4">
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1.5">
                                                        <span className="text-gray-500 font-medium">CPU</span>
                                                        <span className="font-bold text-gray-700">{server.cpu}%</span>
                                                    </div>
                                                    <ProgressBar value={server.cpu} colorClass={getProgressColor(server.cpu)} />
                                                </div>
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1.5">
                                                        <span className="text-gray-500 font-medium">Memory</span>
                                                        <span className="font-bold text-gray-700">{server.memory}%</span>
                                                    </div>
                                                    <ProgressBar value={server.memory} colorClass={getProgressColor(server.memory)} />
                                                </div>
                                            </div>

                                            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
                                                <StatusChip status={server.status} />
                                                <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                                                    <Activity size={12} /> {server.network} MB/s
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* List View */}
                            {viewMode === 'list' && (
                                <div className="d3-table-container">
                                    <table className="d3-table">
                                        <thead>
                                            <tr>
                                                <th>Server Name</th>
                                                <th>Status</th>
                                                <th>CPU Usage</th>
                                                <th>Memory</th>
                                                <th>Disk</th>
                                                <th className="text-right">Traffic</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {servers.map(server => (
                                                <tr key={server.id}>
                                                    <td>
                                                        <div className="flex items-center gap-3">
                                                            <div className="p-2 bg-gray-100 rounded-lg text-gray-500">
                                                                <Box size={16} />
                                                            </div>
                                                            <div>
                                                                <p className="font-semibold text-gray-800 text-sm">{server.name}</p>
                                                                <p className="text-xs text-gray-400 font-mono">{server.ip}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td><StatusChip status={server.status} /></td>
                                                    <td>
                                                        <div className="w-32">
                                                            <div className="flex justify-between text-xs mb-1">
                                                                <span className="font-medium text-gray-700">{server.cpu}%</span>
                                                            </div>
                                                            <ProgressBar value={server.cpu} colorClass={getProgressColor(server.cpu)} />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="w-32">
                                                            <div className="flex justify-between text-xs mb-1">
                                                                <span className="font-medium text-gray-700">{server.memory}%</span>
                                                            </div>
                                                            <ProgressBar value={server.memory} colorClass={getProgressColor(server.memory)} />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="w-32">
                                                            <div className="flex justify-between text-xs mb-1">
                                                                <span className="font-medium text-gray-700">{server.disk}%</span>
                                                            </div>
                                                            <div className="d3-progress-bg">
                                                                <div className="d3-progress-fill bg-gray-400" style={{ width: `${server.disk}%` }}></div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="text-right">
                                                        <span className="font-mono text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">{server.network} MB/s</span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex gap-6 h-full overflow-hidden">
                            {/* CCTV View */}

                            {/* Left Panel: Tree View */}
                            <div className="d3-card w-72 flex flex-col p-0 overflow-hidden">
                                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-semibold text-gray-800">Device Tree</h3>
                                    <button className="p-1 hover:bg-gray-100 rounded text-blue-600">
                                        <Plus size={18} />
                                    </button>
                                </div>
                                <div className="flex-1 overflow-y-auto p-2">
                                    {treeData.map(node => (
                                        <TreeItem key={node.id} node={node} level={0} onToggle={toggleNode} />
                                    ))}
                                </div>
                            </div>

                            {/* Right Panel: Video Grid */}
                            <div className="flex-1 flex flex-col gap-4 overflow-hidden">

                                {/* Video Grid Area */}
                                <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-4 overflow-y-auto shadow-sm">
                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                                        gridTemplateRows: `repeat(${gridSize}, 1fr)`,
                                        gap: '1rem',
                                        height: '100%',
                                        minHeight: '0'
                                    }}>
                                        {Array.from({ length: gridSize * gridSize }).map((_, i) => (
                                            <div key={i} className="bg-gray-50 rounded-xl border border-gray-100 relative group overflow-hidden flex items-center justify-center">
                                                <div className="absolute top-3 left-3 bg-black/50 px-2 py-1 rounded text-xs text-white backdrop-blur-sm flex items-center gap-1 z-10">
                                                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                                    CAM-{String(i + 1).padStart(2, '0')}
                                                </div>

                                                {/* No Signal UI */}
                                                <div className="flex flex-col items-center justify-center gap-3 text-gray-400 w-full h-full">
                                                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                                                        <Video size={32} className="opacity-50" />
                                                    </div>
                                                    <div className="flex flex-col items-center gap-1">
                                                        <span className="text-sm font-medium tracking-wider text-gray-500">NO SIGNAL</span>
                                                        <span className="text-xs text-gray-400">Check connection</span>
                                                    </div>
                                                </div>

                                                <div className="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-end gap-2">
                                                    <button className="p-1.5 bg-white/20 hover:bg-white/40 rounded text-white transition backdrop-blur-sm"><MoreHorizontal size={14} /></button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Design3;
