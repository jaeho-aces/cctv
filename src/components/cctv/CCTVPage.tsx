import React, { useState } from 'react';
import VideoView from './VideoView';
import DeviceManagement from './DeviceManagement';
import '../../styles/cctv.css';
import clsx from 'clsx';

const CCTVPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'video' | 'device'>('video');

    return (
        <div className="cctv-container">
            <div className="cctv-tabs">
                <button
                    className={clsx('tab-btn', { active: activeTab === 'video' })}
                    onClick={() => setActiveTab('video')}
                >
                    Video View
                </button>
                <button
                    className={clsx('tab-btn', { active: activeTab === 'device' })}
                    onClick={() => setActiveTab('device')}
                >
                    Device Management
                </button>
            </div>
            <div className="cctv-content">
                {activeTab === 'video' ? <VideoView /> : <DeviceManagement />}
            </div>
        </div>
    );
};

export default CCTVPage;
