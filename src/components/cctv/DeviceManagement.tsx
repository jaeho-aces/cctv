import React, { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import DeviceModal from './DeviceModal';

const DeviceManagement: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('New CCTV Registration');

    const handleOpenModal = (title: string) => {
        setModalTitle(title);
        setIsModalOpen(true);
    };

    return (
        <div className="device-management-container">
            <div className="filter-bar">
                <div className="filter-group">
                    <select className="select-input">
                        <option>All HQs</option>
                    </select>
                    <select className="select-input">
                        <option>All Branches</option>
                    </select>
                    <select className="select-input">
                        <option>All Servers</option>
                    </select>
                </div>
                <div className="filter-group">
                    <button className="action-btn btn-primary" onClick={() => handleOpenModal('New CCTV Registration')}>
                        <Plus size={16} /> New
                    </button>
                    <button className="action-btn btn-secondary" onClick={() => handleOpenModal('Edit CCTV')}>
                        <Edit size={16} /> Edit
                    </button>
                    <button className="action-btn btn-danger">
                        <Trash2 size={16} /> Delete
                    </button>
                </div>
            </div>

            <DeviceModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalTitle}
            />

            <div className="table-container">
                <table className="server-table">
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
                        <tr>
                            <td colSpan={9} style={{ textAlign: 'center', padding: '2rem' }}>
                                No devices found
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DeviceManagement;
