import React, { useState } from 'react';
import clsx from 'clsx';
import { Plus, Edit, Trash2, Search, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import DeviceModal from './DeviceModal';
import { mockDeviceData } from '../../data/mockData';

const subTabs = [
    '영상변환서버 정보',
    '가상서버 정보',
    '미디어 서버 정보',
    '카메라 정보',
    '미디어 정보',
    '영상변환 채널정보',
    '버전 관리',
];

interface SortConfig {
    key: string;
    direction: 'asc' | 'desc';
}

const DeviceManagement: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
    const itemsPerPage = 10;

    // Filter data based on search term
    const filteredItems = mockDeviceData.filter(device =>
        device.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.hq.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.ip.includes(searchTerm)
    );

    // Sort data
    const sortedData = [...filteredItems].sort((a, b) => {
        if (!sortConfig) return 0;

        const key = sortConfig.key as keyof typeof a;
        if (a[key] < b[key]) {
            return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[key] > b[key]) {
            return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
    });

    // Pagination logic
    const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentData = sortedData.slice(startIndex, startIndex + itemsPerPage);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('새 장치 등록');
    const [activeSubTab, setActiveSubTab] = useState('영상변환 채널정보');

    const handleOpenModal = (title: string) => {
        setModalTitle(title);
        setIsModalOpen(true);
    };

    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (key: string) => {
        if (!sortConfig || sortConfig.key !== key) {
            return <ArrowUpDown size={14} className="text-gray-400" />;
        }
        return sortConfig.direction === 'asc'
            ? <ArrowUp size={14} className="text-blue-500" />
            : <ArrowDown size={14} className="text-blue-500" />;
    };

    const SortableHeader = ({ label, sortKey }: { label: string, sortKey: string }) => (
        <th
            className="cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => handleSort(sortKey)}
        >
            <div className="flex items-center gap-1 select-none">
                {label}
                {getSortIcon(sortKey)}
            </div>
        </th>
    );

    return (
        <div className="device-management-container">
            {/* Sub‑tab navigation */}
            <div className="sub-tabs mb-4 flex gap-2">
                {subTabs.map((tab) => (
                    <button
                        key={tab}
                        className={clsx('tab-btn', { active: activeSubTab === tab })}
                        onClick={() => setActiveSubTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Filter bar */}
            <div className="filter-bar mb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="filter-group flex gap-2">
                        <select className="select-input">
                            <option>전체 본부</option>
                        </select>
                        <select className="select-input">
                            <option>전체 서버</option>
                        </select>
                    </div>
                    {/* Search Input */}
                    <div className="search-input-group relative">
                        <input
                            type="text"
                            className="form-input pl-8"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1); // Reset to first page on search
                            }}
                        />
                        <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    </div>
                </div>
                <div className="filter-group flex gap-2">
                    <button className="action-btn btn-primary" onClick={() => handleOpenModal('새 장치 등록')}>
                        <Plus size={16} /> 신규
                    </button>
                    <button className="action-btn btn-secondary" onClick={() => handleOpenModal('장치 수정')}>
                        <Edit size={16} /> 수정
                    </button>
                    <button className="action-btn btn-danger">
                        <Trash2 size={16} /> 삭제
                    </button>
                </div>
            </div>

            {/* Modal */}
            <DeviceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={modalTitle} />

            {/* Table */}
            <div className="table-container flex-1 flex flex-col">
                <div className="flex-1 overflow-auto">
                    <table className="server-table">
                        <thead>
                            <tr>
                                <SortableHeader label="ID" sortKey="id" />
                                <SortableHeader label="본부" sortKey="hq" />
                                <SortableHeader label="서버 IP" sortKey="ip" />
                                <SortableHeader label="상태" sortKey="status" />
                                <SortableHeader label="해상도" sortKey="size" />
                                <SortableHeader label="FPS" sortKey="fps" />
                                <SortableHeader label="최종 확인" sortKey="lastChecked" />
                                <SortableHeader label="등록일" sortKey="registered" />
                            </tr>
                        </thead>
                        <tbody>
                            {currentData.length > 0 ? (
                                currentData.map((device) => (
                                    <tr key={device.id}>
                                        <td>{device.id}</td>
                                        <td>{device.hq}</td>
                                        <td>{device.ip}</td>
                                        <td>
                                            <span
                                                style={{
                                                    color:
                                                        device.status === 'active'
                                                            ? 'var(--success)'
                                                            : device.status === 'warning'
                                                                ? 'var(--warning)'
                                                                : 'var(--danger)',
                                                    fontWeight: 500,
                                                }}
                                            >
                                                {device.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td>{device.size}</td>
                                        <td>{device.fps}</td>
                                        <td>{device.lastChecked}</td>
                                        <td>{device.registered}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={8} style={{ textAlign: 'center', padding: '2rem' }}>
                                        검색 결과가 없습니다
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 0 && (
                    <div className="pagination-controls flex justify-center items-center gap-2 mt-4 py-2 border-t border-gray-200">
                        <button
                            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <span className="text-sm font-medium">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DeviceManagement;
