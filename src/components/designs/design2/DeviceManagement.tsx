import { useState } from 'react';
import {
    Plus,
    Edit,
    Trash2
} from 'lucide-react';
import DeviceModal from './DeviceModal';
import Select from '../../common/Select';
import '../../../styles/design2.css';
import { mockDeviceData, type Device } from '../../../data/mockData';

const DeviceManagement = () => {
    const [devices] = useState<Device[]>(mockDeviceData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('New CCTV');

    const handleOpenModal = (title: string) => {
        setModalTitle(title);
        setIsModalOpen(true);
    };

    return (
        <div className="d2-content">
            {/* Filter Bar */}
            <div className="d2-card p-4 flex flex-col md:flex-row justify-between gap-4" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center' }}>
                <div className="flex gap-2 flex-1" style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
                    <div style={{ width: '150px' }}>
                        <Select
                            options={[{ value: 'all', label: '전체 본부' }]}
                            defaultValue="all"
                        />
                    </div>
                    <div style={{ width: '150px' }}>
                        <Select
                            options={[{ value: 'all', label: '전체 지사' }]}
                            defaultValue="all"
                        />
                    </div>
                    <div style={{ width: '150px' }}>
                        <Select
                            options={[{ value: 'all', label: '전체 서버' }]}
                            defaultValue="all"
                        />
                    </div>
                </div>
                <div className="flex gap-2" style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => handleOpenModal('New CCTV Registration')}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded flex items-center gap-2 transition shadow-lg shadow-indigo-500/20 text-sm font-medium"
                    >
                        <Plus size={16} /> 신규 등록
                    </button>
                    <button
                        onClick={() => handleOpenModal('Edit CCTV')}
                        className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded flex items-center gap-2 transition text-sm font-medium border border-slate-600"
                    >
                        <Edit size={16} /> 수정
                    </button>
                    <button className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 px-4 py-2 rounded flex items-center gap-2 transition text-sm font-medium">
                        <Trash2 size={16} /> 삭제
                    </button>
                </div>
            </div>

            {/* Device Table */}
            <div className="d2-table-container">
                <div style={{ overflowX: 'auto' }}>
                    <table className="d2-table">
                        <thead>
                            <tr>
                                <th>장치 ID</th>
                                <th>본부</th>
                                <th>지사</th>
                                <th>서버 IP</th>
                                <th>상태</th>
                                <th>해상도</th>
                                <th>FPS</th>
                                <th>최근 점검</th>
                                <th>등록일</th>
                            </tr>
                        </thead>
                        <tbody>
                            {devices.length > 0 ? (
                                devices.map(device => (
                                    <tr key={device.id}>
                                        <td className="font-mono text-slate-300">{device.id}</td>
                                        <td>{device.hq}</td>
                                        <td>{device.branch}</td>
                                        <td className="font-mono text-slate-400">{device.ip}</td>
                                        <td>
                                            <span style={{
                                                display: 'inline-flex', alignItems: 'center', gap: '0.375rem', padding: '0.125rem 0.625rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 500,
                                                backgroundColor: device.status === 'active' ? 'rgba(16, 185, 129, 0.1)' : device.status === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(100, 116, 139, 0.1)',
                                                color: device.status === 'active' ? '#34d399' : device.status === 'warning' ? '#fbbf24' : '#94a3b8',
                                                border: `1px solid ${device.status === 'active' ? 'rgba(16, 185, 129, 0.2)' : device.status === 'warning' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(100, 116, 139, 0.2)'}`
                                            }}>
                                                <span className={`w-1.5 h-1.5 rounded-full`} style={{
                                                    width: '0.375rem',
                                                    height: '0.375rem',
                                                    borderRadius: '9999px',
                                                    backgroundColor: device.status === 'active' ? '#34d399' : device.status === 'warning' ? '#fbbf24' : '#94a3b8'
                                                }}></span>
                                                {device.status === 'active' ? '정상' : device.status === 'warning' ? '점검필요' : '비활성'}
                                            </span>
                                        </td>
                                        <td className="text-slate-400">{device.size}</td>
                                        <td className="text-slate-400">{device.fps}</td>
                                        <td className="text-slate-500 text-xs">{device.lastChecked}</td>
                                        <td className="text-slate-500 text-xs">{device.registered}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={9} style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                                        등록된 장치가 없습니다
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <DeviceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalTitle}
            />
        </div>
    );
};

export default DeviceManagement;
