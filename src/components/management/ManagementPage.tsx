import React, { useState } from 'react';
import DeviceManagement from '../cctv/DeviceManagement';
import '../../styles/management.css';

const ManagementPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'device' | 'general' | 'settings'>('device');

    return (
        <div className="management-container">
            <div className="management-tabs">
                <button
                    className={`management-tab-btn ${activeTab === 'device' ? 'active' : ''}`}
                    onClick={() => setActiveTab('device')}
                >
                    장치 관리
                </button>
                <button
                    className={`management-tab-btn ${activeTab === 'general' ? 'active' : ''}`}
                    onClick={() => setActiveTab('general')}
                >
                    일반 관리
                </button>
                <button
                    className={`management-tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
                    onClick={() => setActiveTab('settings')}
                >
                    설정
                </button>
            </div>

            <div className="management-content">
                {activeTab === 'device' && <DeviceManagement />}
                {activeTab === 'general' && (
                    <div className="placeholder-content">
                        <h2>일반 관리</h2>
                        <p>일반 관리 기능이 여기에 표시됩니다.</p>
                    </div>
                )}
                {activeTab === 'settings' && (
                    <div className="placeholder-content">
                        <h2>설정</h2>
                        <p>시스템 설정이 여기에 표시됩니다.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManagementPage;
