import { useState, useEffect } from 'react';
import {
    ChevronRight,
    ChevronDown,
    Video,
    Folder,
    Server,
    MoreVertical,
    Plus,
    X
} from 'lucide-react';
import Select from '../../common/Select';
import DeviceManagement from './DeviceManagement';
import '../../../styles/design2.css';
import { mockTreeData, type TreeNode } from '../../../data/mockData';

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
                    <h3 className="text-lg font-semibold text-white">새 장치 등록</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6 space-y-4" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="space-y-2">
                        <label className="text-sm text-slate-400">장치 이름</label>
                        <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none" placeholder="예: 로비 카메라 01" />
                    </div>
                    <div className="grid grid-cols-2 gap-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">IP 주소</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none" placeholder="192.168.1.100" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">포트</label>
                            <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none" placeholder="8080" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm text-slate-400">타입</label>
                        <select className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white focus:border-indigo-500 outline-none">
                            <option>카메라</option>
                            <option>NVR</option>
                            <option>센서</option>
                        </select>
                    </div>
                </div>
                <div className="p-4 border-t border-slate-700 flex justify-end gap-3" style={{ padding: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', backgroundColor: '#1e293b' }}>
                    <button onClick={onClose} className="px-4 py-2 rounded text-slate-300 hover:bg-slate-700 transition">취소</button>
                    <button onClick={onClose} className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-lg shadow-indigo-500/20">장치 등록</button>
                </div>
            </div>
        </div>
    );
};

// --- Main CCTV Component ---
const CCTV = ({ activePage }: { activePage: 'dashboard' | 'cctv-view' | 'cctv-manage' }) => {
    const [treeData, setTreeData] = useState(mockTreeData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'cctv-view' | 'cctv-manage'>(activePage === 'dashboard' ? 'cctv-view' : activePage);
    const [gridSize, setGridSize] = useState(2);

    // Sync activeTab with activePage prop
    useEffect(() => {
        if (activePage !== 'dashboard') {
            setActiveTab(activePage);
        }
    }, [activePage]);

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


            {/* Content Area */}
            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'row', gap: '1.5rem' }}>

                {activeTab === 'cctv-view' ? (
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
                                <div className="flex gap-2" style={{ display: 'flex', gap: '0.5rem', width: '140px' }}>
                                    <Select
                                        options={[
                                            { value: '2', label: '2x2 Grid' },
                                            { value: '3', label: '3x3 Grid' },
                                            { value: '4', label: '4x4 Grid' },
                                        ]}
                                        value={gridSize.toString()}
                                        onChange={(e) => setGridSize(Number(e.target.value))}
                                    />
                                </div>
                            </div>

                            {/* Video Grid Area */}
                            <div className="flex-1 bg-slate-900 rounded-xl border border-slate-700 p-4 overflow-y-auto" style={{ flex: 1, backgroundColor: '#0f172a', borderRadius: '0.75rem', border: '1px solid #334155', padding: '1rem', overflowY: 'auto' }}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                                    gridTemplateRows: `repeat(${gridSize}, 1fr)`,
                                    gap: '1rem',
                                    height: '100%',
                                    minHeight: '0'
                                }}>
                                    {Array.from({ length: gridSize * gridSize }).map((_, i) => (
                                        <div key={i} className="bg-slate-800 rounded-lg border border-slate-700 relative group overflow-hidden flex items-center justify-center">
                                            <div className="absolute top-3 left-3 bg-black/50 px-2 py-1 rounded text-xs text-white backdrop-blur-sm flex items-center gap-1 z-10">
                                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                                CAM-{String(i + 1).padStart(2, '0')}
                                            </div>

                                            {/* No Signal UI */}
                                            <div className="flex flex-col items-center justify-center gap-3 text-slate-600 w-full h-full bg-slate-900/50">
                                                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shadow-inner">
                                                    <Video size={32} className="opacity-50" />
                                                </div>
                                                <div className="flex flex-col items-center gap-1">
                                                    <span className="text-sm font-medium tracking-wider text-slate-500">NO SIGNAL</span>
                                                    <span className="text-xs text-slate-600">Check connection</span>
                                                </div>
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
                    <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        {/* Sub-tabs for Device Management */}
                        <div className="flex border-b border-slate-700 overflow-x-auto" style={{ display: 'flex', borderBottom: '1px solid #334155', overflowX: 'auto', flexShrink: 0 }}>
                            <button
                                className="px-4 py-3 text-sm font-medium border-b-2 border-indigo-500 text-white whitespace-nowrap"
                                style={{
                                    padding: '0.75rem 1rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    borderBottomWidth: '2px',
                                    borderBottomColor: '#6366f1',
                                    color: '#ffffff',
                                    cursor: 'pointer',
                                    background: 'none',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                영상변환 채널정보
                            </button>
                            <button
                                className="px-4 py-3 text-sm font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap"
                                style={{
                                    padding: '0.75rem 1rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    borderBottomWidth: '2px',
                                    borderBottomColor: 'transparent',
                                    color: '#94a3b8',
                                    cursor: 'pointer',
                                    background: 'none',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                영상변환서버 정보
                            </button>
                            <button
                                className="px-4 py-3 text-sm font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap"
                                style={{
                                    padding: '0.75rem 1rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    borderBottomWidth: '2px',
                                    borderBottomColor: 'transparent',
                                    color: '#94a3b8',
                                    cursor: 'pointer',
                                    background: 'none',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                가상서버 정보
                            </button>
                            <button
                                className="px-4 py-3 text-sm font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap"
                                style={{
                                    padding: '0.75rem 1rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    borderBottomWidth: '2px',
                                    borderBottomColor: 'transparent',
                                    color: '#94a3b8',
                                    cursor: 'pointer',
                                    background: 'none',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                미디어 서버 정보
                            </button>
                            <button
                                className="px-4 py-3 text-sm font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap"
                                style={{
                                    padding: '0.75rem 1rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    borderBottomWidth: '2px',
                                    borderBottomColor: 'transparent',
                                    color: '#94a3b8',
                                    cursor: 'pointer',
                                    background: 'none',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                카메라 정보
                            </button>
                            <button
                                className="px-4 py-3 text-sm font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap"
                                style={{
                                    padding: '0.75rem 1rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    borderBottomWidth: '2px',
                                    borderBottomColor: 'transparent',
                                    color: '#94a3b8',
                                    cursor: 'pointer',
                                    background: 'none',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                미디어 정보
                            </button>
                            <button
                                className="px-4 py-3 text-sm font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap"
                                style={{
                                    padding: '0.75rem 1rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    borderBottomWidth: '2px',
                                    borderBottomColor: 'transparent',
                                    color: '#94a3b8',
                                    cursor: 'pointer',
                                    background: 'none',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                버전 관리
                            </button>
                        </div>

                        {/* DeviceManagement Content */}
                        <div style={{ flex: 1, overflow: 'hidden' }}>
                            <DeviceManagement />
                        </div>
                    </div>
                )}
            </div>

            {/* Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        </div>
    );
};

export default CCTV;
