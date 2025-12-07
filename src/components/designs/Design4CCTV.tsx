import React, { useState } from 'react';
import {
    Video,
    Server,
    MapPin,
    ChevronRight,
    ChevronDown,
    Plus,
    Edit,
    Trash2,
    Search,
    Filter
} from 'lucide-react';
import { mockTreeData, mockDeviceData, type TreeNode as TreeNodeType } from '../../data/mockData';

// --- Components for Video View ---

const TreeNode: React.FC<{ item: TreeNodeType; level: number }> = ({ item, level }) => {
    const [isOpen, setIsOpen] = useState(item.isOpen ?? (level === 0));
    const hasChildren = item.children && item.children.length > 0;

    return (
        <div className="select-none">
            <div
                className={`flex items-center gap-2 py-1.5 px-2 hover:bg-gray-100 cursor-pointer text-sm ${hasChildren ? 'font-medium text-gray-700' : 'text-gray-600'}`}
                style={{ paddingLeft: `${level * 16 + 8}px` }}
                onClick={() => hasChildren && setIsOpen(!isOpen)}
            >
                {hasChildren && (
                    <span className="text-gray-400">
                        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </span>
                )}
                {!hasChildren && <span className="w-3.5" />}

                <span className="text-gray-500">
                    {item.type === 'server' && <Server size={14} />}
                    {item.type === 'region' && <MapPin size={14} />}
                    {item.type === 'sub-region' && <MapPin size={14} />}
                    {item.type === 'camera' && <Video size={14} />}
                </span>
                <span>{item.label}</span>
            </div>

            {isOpen && hasChildren && (
                <div>
                    {item.children!.map((child) => (
                        <TreeNode key={child.id} item={child} level={level + 1} />
                    ))}
                </div>
            )}
        </div>
    );
};

const VideoView: React.FC = () => {
    return (
        <div className="flex h-full gap-4">
            {/* Tree Sidebar */}
            <div className="w-64 flex flex-col border border-gray-300 rounded bg-white shadow-sm">
                <div className="p-3 border-b border-gray-200 bg-gray-50 font-bold text-gray-700 text-sm flex items-center gap-2">
                    <MapPin size={16} />
                    지역 / 서버
                </div>
                <div className="flex-1 overflow-y-auto p-2">
                    {mockTreeData.map((item) => (
                        <TreeNode key={item.id} item={item} level={0} />
                    ))}
                </div>
            </div>

            {/* Video Grid */}
            <div className="flex-1 bg-gray-100 rounded border border-gray-300 p-4 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="aspect-video bg-black rounded border border-gray-400 relative group overflow-hidden shadow-sm">
                            <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                                CAM-{i + 1}
                            </div>
                            <div className="flex items-center justify-center h-full text-gray-500 flex-col gap-2">
                                <Video size={32} className="opacity-20" />
                                <span className="text-sm font-medium opacity-50">신호 없음</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Components for Device Management ---

const DeviceManagement: React.FC = () => {
    const subTabs = [
        '영상변환서버 정보',
        '가상서버 정보',
        '미디어 서버 정보',
        '카메라 정보',
        '미디어 정보',
        '영상변환 채널정보',
        '버전 관리',
    ];
    const [activeSubTab, setActiveSubTab] = useState('영상변환 채널정보');

    return (
        <div className="flex flex-col h-full">
            {/* Sub Tabs */}
            <div className="flex flex-wrap gap-1 mb-4 border-b border-gray-200 pb-1">
                {subTabs.map((tab) => (
                    <button
                        key={tab}
                        className={`px-3 py-1.5 text-xs font-medium rounded-t transition-colors ${activeSubTab === tab
                            ? 'bg-white text-blue-700 border border-gray-300 border-b-white -mb-px z-10'
                            : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border border-transparent'
                            }`}
                        onClick={() => setActiveSubTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-3 border border-gray-300 rounded mb-4 shadow-sm flex flex-wrap gap-3 items-center justify-between">
                <div className="flex gap-2">
                    <select className="h-8 text-xs border border-gray-300 rounded px-2 bg-white text-gray-700 focus:border-blue-500 focus:outline-none">
                        <option>전체 본부</option>
                    </select>
                    <select className="h-8 text-xs border border-gray-300 rounded px-2 bg-white text-gray-700 focus:border-blue-500 focus:outline-none">
                        <option>전체 지사</option>
                    </select>
                    <select className="h-8 text-xs border border-gray-300 rounded px-2 bg-white text-gray-700 focus:border-blue-500 focus:outline-none">
                        <option>전체 서버</option>
                    </select>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors shadow-sm">
                        <Plus size={14} /> 신규
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-gray-700 border border-gray-300 text-xs font-medium rounded hover:bg-gray-50 transition-colors shadow-sm">
                        <Edit size={14} /> 수정
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-red-600 border border-gray-300 text-xs font-medium rounded hover:bg-red-50 transition-colors shadow-sm">
                        <Trash2 size={14} /> 삭제
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-auto border border-gray-300 rounded bg-white shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 sticky top-0 z-10">
                        <tr>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">ID</th>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">본부</th>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">지사</th>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">서버 IP</th>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200 text-center">상태</th>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">해상도</th>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">FPS</th>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">최종 확인</th>
                            <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase border-b border-gray-200">등록일</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {mockDeviceData.map((device) => (
                            <tr key={device.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3 text-sm text-gray-600">{device.id}</td>
                                <td className="px-4 py-3 text-sm text-gray-800 font-medium">{device.hq}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{device.branch}</td>
                                <td className="px-4 py-3 text-sm font-mono text-gray-600">{device.ip}</td>
                                <td className="px-4 py-3 text-center">
                                    <span className={`inline-flex px-2 py-0.5 text-xs font-bold rounded border ${device.status === 'active' ? 'bg-green-100 text-green-700 border-green-200' :
                                        device.status === 'warning' ? 'bg-orange-100 text-orange-700 border-orange-200' :
                                            'bg-red-100 text-red-700 border-red-200'
                                        }`}>
                                        {device.status.toUpperCase()}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-600">{device.size}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{device.fps}</td>
                                <td className="px-4 py-3 text-sm text-gray-500">{device.lastChecked}</td>
                                <td className="px-4 py-3 text-sm text-gray-500">{device.registered}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// --- Main Component ---

const Design4CCTV: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'video' | 'device'>('video');

    return (
        <div className="flex flex-col h-full p-4">
            {/* Top Tabs */}
            <div className="flex gap-2 mb-4">
                <button
                    className={`px-4 py-2 text-sm font-bold rounded shadow-sm border transition-all ${activeTab === 'video'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                        }`}
                    onClick={() => setActiveTab('video')}
                >
                    영상 보기
                </button>
                <button
                    className={`px-4 py-2 text-sm font-bold rounded shadow-sm border transition-all ${activeTab === 'device'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                        }`}
                    onClick={() => setActiveTab('device')}
                >
                    장비 관리
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 min-h-0">
                {activeTab === 'video' ? <VideoView /> : <DeviceManagement />}
            </div>
        </div>
    );
};

export default Design4CCTV;
