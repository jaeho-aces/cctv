import React, { useState } from 'react';
import clsx from 'clsx';
import { Plus, Edit, Trash2 } from 'lucide-react';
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

const DeviceManagement: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('새 장치 등록');
    const [activeSubTab, setActiveSubTab] = useState('영상변환 채널정보');

    const handleOpenModal = (title: string) => {
        setModalTitle(title);
        setIsModalOpen(true);
    };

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
            <div className="filter-bar mb-4 flex items-center gap-4">
                <div className="filter-group flex gap-2">
                    <select className="select-input">
                        <option>전체 본부</option>
                    </select>
                    <select className="select-input">
                        <option>전체 지사</option>
                    </select>
                    <select className="select-input">
                        <option>전체 서버</option>
                    </select>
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
            <div className="table-container">
                <table className="server-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>본부</th>
                            <th>지사</th>
                            <th>서버 IP</th>
                            <th>상태</th>
                            <th>해상도</th>
                            <th>FPS</th>
                            <th>최종 확인</th>
                            <th>등록일</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockDeviceData.length > 0 ? (
                            mockDeviceData.map((device) => (
                                <tr key={device.id}>
                                    <td>{device.id}</td>
                                    <td>{device.hq}</td>
                                    <td>{device.branch}</td>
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
                                <td colSpan={9} style={{ textAlign: 'center', padding: '2rem' }}>
                                    장비가 없습니다
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DeviceManagement;
