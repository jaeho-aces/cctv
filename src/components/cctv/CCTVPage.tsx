import React, { useState } from 'react';
import VideoView from './VideoView';
import DeviceManagement from './DeviceManagement';
import '../../styles/cctv.css';
import clsx from 'clsx';

const CCTVPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'video' | 'device'>('video');

    return (
        <div className="cctv-container -mt-4">
            <div className="cctv-tabs !pb-0">
                <button
                    className={clsx('tab-btn', { active: activeTab === 'video' })}
                    onClick={() => setActiveTab('video')}
                >
                    비디오 보기
                </button>
                <button
                    className={clsx('tab-btn', { active: activeTab === 'device' })}
                    onClick={() => setActiveTab('device')}
                >
                    장비 관리
                </button>

                <button
                    className={clsx('tab-btn', { active: false })}
                >
                    일반 관리
                </button>

                <button
                    className={clsx('tab-btn', { active: false })}
                >
                    설정
                </button>

                <button
                    className={clsx('tab-btn', { active: false })}
                >
                    주의사항
                </button>
            </div>
            <div className="cctv-content ">
                {activeTab === 'video' ? <VideoView /> : <DeviceManagement />}
            </div>
        </div>
    );
};

export default CCTVPage;
