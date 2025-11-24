import { useState } from 'react';
import {
    Plus,
    Edit,
    Trash2
} from 'lucide-react';
import DeviceModal from './DeviceModal';
import '../../../styles/design2.css';

interface Device {
    id: string;
    hq: string;
    branch: string;
    serverIp: string;
    status: 'active' | 'inactive';
    size: string;
    fps: string;
    lastChecked: string;
    registered: string;
}

const initialDevices: Device[] = [
    { id: '1234', hq: 'Construction Dept', branch: 'Seoul Branch', serverIp: '192.168.1.101', status: 'active', size: '1920x1080', fps: '30', lastChecked: '2023-10-27 10:00:00', registered: '2023-01-15' },
    { id: '5678', hq: 'Maintenance Dept', branch: 'Busan Branch', serverIp: '192.168.1.200', status: 'inactive', size: '1280x720', fps: '15', lastChecked: '2023-10-26 15:30:00', registered: '2023-02-20' },
];

const DeviceManagement = () => {
    const [devices] = useState<Device[]>(initialDevices);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('New CCTV Registration');

    const handleOpenModal = (title: string) => {
        setModalTitle(title);
        setIsModalOpen(true);
    };

    return (
        <div className="d2-content">
            {/* Filter Bar */}
            <div className="d2-card p-4 flex flex-col md:flex-row justify-between gap-4" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center' }}>
                <div className="flex gap-2 flex-1" style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
                    <select className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-slate-200 outline-none focus:border-indigo-500 text-sm">
                        <option>All HQs</option>
                    </select>
                    <select className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-slate-200 outline-none focus:border-indigo-500 text-sm">
                        <option>All Branches</option>
                    </select>
                    <select className="bg-slate-900 border border-slate-700 rounded px-3 py-2 text-slate-200 outline-none focus:border-indigo-500 text-sm">
                        <option>All Servers</option>
                    </select>
                </div>
                <div className="flex gap-2" style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => handleOpenModal('New CCTV Registration')}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded flex items-center gap-2 transition shadow-lg shadow-indigo-500/20 text-sm font-medium"
                    >
                        <Plus size={16} /> New
                    </button>
                    <button
                        onClick={() => handleOpenModal('Edit CCTV')}
                        className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded flex items-center gap-2 transition text-sm font-medium"
                    >
                        <Edit size={16} /> Edit
                    </button>
                    <button className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 px-4 py-2 rounded flex items-center gap-2 transition text-sm font-medium">
                        <Trash2 size={16} /> Delete
                    </button>
                </div>
            </div>

            {/* Device Table */}
            <div className="d2-table-container">
                <div style={{ overflowX: 'auto' }}>
                    <table className="d2-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>HQ</th>
                                <th>Branch</th>
                                <th>Server IP</th>
                                <th>Status</th>
                                <th>Size</th>
                                <th>FPS</th>
                                <th>Last Checked</th>
                                <th>Registered</th>
                            </tr>
                        </thead>
                        <tbody>
                            {devices.length > 0 ? (
                                devices.map(device => (
                                    <tr key={device.id}>
                                        <td className="font-mono text-slate-300">{device.id}</td>
                                        <td>{device.hq}</td>
                                        <td>{device.branch}</td>
                                        <td className="font-mono text-slate-400">{device.serverIp}</td>
                                        <td>
                                            <span style={{
                                                display: 'inline-flex', alignItems: 'center', gap: '0.375rem', padding: '0.125rem 0.625rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 500,
                                                backgroundColor: device.status === 'active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(100, 116, 139, 0.1)',
                                                color: device.status === 'active' ? '#34d399' : '#94a3b8',
                                                border: `1px solid ${device.status === 'active' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(100, 116, 139, 0.2)'}`
                                            }}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${device.status === 'active' ? 'bg-emerald-400' : 'bg-slate-400'}`} style={{ width: '0.375rem', height: '0.375rem', borderRadius: '9999px', backgroundColor: device.status === 'active' ? '#34d399' : '#94a3b8' }}></span>
                                                {device.status === 'active' ? 'Active' : 'Inactive'}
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
                                        No devices found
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
