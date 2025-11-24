import { useState } from 'react';
import {
    ChevronRight,
    ChevronDown,
    Video,
    Folder,
    Server,
    MoreVertical,
    Plus,
    X,
    Settings
} from 'lucide-react';
import DeviceManagement from './DeviceManagement';
import '../../../styles/design2.css';

// --- Types ---
interface TreeNode {
    id: string;
    label: string;
    type: 'server' | 'region' | 'sub-region' | 'camera';
    children?: TreeNode[];
    isOpen?: boolean;
}

// --- Mock Data ---
const initialTreeData: TreeNode[] = [
    {
        id: 'server-1',
        label: 'Main Server A',
        type: 'server',
        isOpen: true,
        children: [
            {
                id: 'region-1',
                label: 'Seoul HQ',
                type: 'region',
                isOpen: true,
                children: [
                    { id: 'cam-1', label: 'Entrance Cam', type: 'camera' },
                    { id: 'cam-2', label: 'Lobby Cam', type: 'camera' },
                ]
            },
            {
                id: 'region-2',
                label: 'Busan Branch',
                type: 'region',
                children: [
                    { id: 'cam-3', label: 'Warehouse Cam', type: 'camera' },
                ]
            }
        ]
    }
];

// --- Components ---

// 1. Tree Item Component
const TreeItem = ({ node, level, onToggle }: { node: TreeNode; level: number; onToggle: (id: string) => void }) => {
    const isFolder = node.children && node.children.length > 0;

    return (
        <div>
            <div
                className="d2-tree-item"
                style={{
                    paddingLeft: `${level * 12 + 12}px`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    paddingTop: '8px',
                    paddingBottom: '8px',
                    cursor: 'pointer',
                    color: '#94a3b8',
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

                {node.type === 'server' && <Server size={14} className="text-indigo-400" />}
                {node.type === 'region' && <Folder size={14} className="text-amber-400" />}
                {node.type === 'camera' && <Video size={14} className="text-emerald-400" />}

                <span className={node.type === 'camera' ? 'text-slate-300' : ''}>{node.label}</span>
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

// 2. Modal Component
const Modal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50
        }}>
            <div className="d2-card" style={{ width: '500px', padding: '0', overflow: 'hidden' }}>
                <div className="d2-header" style={{ height: '3.5rem', padding: '0 1.5rem', borderBottom: '1px solid #334155' }}>
                    <h3 className="text-lg font-semibold text-white">Add New Device</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6 space-y-4" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="space-y-2">
                        <label className="text-sm text-slate-400">Device Name</label>
                        <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none" placeholder="e.g. Lobby Cam 01" />
                    </div>
                    <div className="grid grid-cols-2 gap-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">IP Address</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none" placeholder="192.168.1.100" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">Port</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none" placeholder="8080" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm text-slate-400">Type</label>
                        <select className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none">
                            <option>Camera</option>
                            <option>NVR</option>
                            <option>Sensor</option>
                        </select>
                    </div>
                </div>
                <div className="p-4 border-t border-slate-700 flex justify-end gap-3" style={{ padding: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', backgroundColor: '#1e293b' }}>
                    <button onClick={onClose} className="px-4 py-2 rounded text-slate-300 hover:bg-slate-700 transition">Cancel</button>
                    <button onClick={onClose} className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-lg shadow-indigo-500/20">Add Device</button>
                </div>
            </div>
        </div>
    );
};

// --- Main CCTV Component ---
const CCTV = () => {
    const [treeData, setTreeData] = useState(initialTreeData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'view' | 'manage'>('view');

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

    return (
        <div className="d2-content" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: 'calc(100vh - 4rem)', overflow: 'hidden' }}>

            {/* Tab Navigation */}
            <div className="flex border-b border-slate-700" style={{ display: 'flex', borderBottom: '1px solid #334155' }}>
                <button
                    onClick={() => setActiveTab('view')}
                    className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'view' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
                    style={{
                        padding: '0.75rem 1.5rem',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        borderBottomWidth: '2px',
                        borderBottomColor: activeTab === 'view' ? '#6366f1' : 'transparent',
                        color: activeTab === 'view' ? '#ffffff' : '#94a3b8',
                        cursor: 'pointer',
                        background: 'none'
                    }}
                >
                    <div className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Video size={16} />
                        영상 보기
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab('manage')}
                    className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'manage' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
                    style={{
                        padding: '0.75rem 1.5rem',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        borderBottomWidth: '2px',
                        borderBottomColor: activeTab === 'manage' ? '#6366f1' : 'transparent',
                        color: activeTab === 'manage' ? '#ffffff' : '#94a3b8',
                        cursor: 'pointer',
                        background: 'none'
                    }}
                >
                    <div className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Settings size={16} />
                        장치 관리
                    </div>
                </button>
            </div>

            {/* Content Area */}
            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'row', gap: '1.5rem' }}>

                {activeTab === 'view' ? (
                    <>
                        {/* Left Panel: Tree View */}
                        <div className="d2-card" style={{ width: '280px', display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden' }}>
                            <div className="p-4 border-b border-slate-700 flex justify-between items-center" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 className="font-semibold text-white">Device Tree</h3>
                                <button onClick={() => setIsModalOpen(true)} className="p-1 hover:bg-slate-700 rounded text-indigo-400">
                                    <Plus size={18} />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-2" style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
                                {treeData.map(node => (
                                    <TreeItem key={node.id} node={node} level={0} onToggle={toggleNode} />
                                ))}
                            </div>
                        </div>

                        {/* Right Panel: Video Grid */}
                        <div className="flex-1 flex flex-col gap-4" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem', overflow: 'hidden' }}>

                            {/* Toolbar */}
                            <div className="d2-card p-3 flex justify-between items-center" style={{ padding: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div className="flex gap-2" style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button className="d2-toggle-btn active">Live View</button>
                                    <button className="d2-toggle-btn inactive">Playback</button>
                                </div>
                                <div className="flex gap-2" style={{ display: 'flex', gap: '0.5rem' }}>
                                    <select className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded px-3 py-1.5 outline-none focus:border-indigo-500">
                                        <option>2x2 Grid</option>
                                        <option>3x3 Grid</option>
                                        <option>4x4 Grid</option>
                                    </select>
                                </div>
                            </div>

                            {/* Video Grid Area */}
                            <div className="flex-1 bg-slate-900 rounded-xl border border-slate-700 p-4 overflow-y-auto" style={{ flex: 1, backgroundColor: '#0f172a', borderRadius: '0.75rem', border: '1px solid #334155', padding: '1rem', overflowY: 'auto' }}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2, 1fr)',
                                    gridTemplateRows: 'repeat(2, 1fr)',
                                    gap: '1rem',
                                    height: '100%'
                                }}>
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="bg-slate-800 rounded-lg border border-slate-700 relative group overflow-hidden flex items-center justify-center">
                                            <div className="absolute top-3 left-3 bg-black/50 px-2 py-1 rounded text-xs text-white backdrop-blur-sm flex items-center gap-1">
                                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                                CAM-{String(i).padStart(2, '0')}
                                            </div>
                                            <div className="text-slate-600 flex flex-col items-center gap-2">
                                                <Video size={32} />
                                                <span className="text-sm">No Signal</span>
                                            </div>
                                            <div className="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-end gap-2">
                                                <button className="p-1.5 bg-slate-700 hover:bg-indigo-600 rounded text-white transition"><MoreVertical size={14} /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                ) : (
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                        <DeviceManagement />
                    </div>
                )}
            </div>

            {/* Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        </div>
    );
};

export default CCTV;
