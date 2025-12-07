import React from 'react';
import TreeMenu from './TreeMenu';
import { mockTreeData } from '../../data/mockData';

const VideoView: React.FC = () => {
    return (
        <div className="video-view-container">
            <div className="tree-sidebar">
                <div className="tree-header">지역 / 서버</div>
                <div className="tree-content">
                    <TreeMenu items={mockTreeData} />
                </div>
            </div>
            <div className="video-grid-container">
                <div className="video-grid">
                    {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="video-placeholder">
                            <div className="video-overlay">CAM-{i + 1}</div>
                            <span>신호 없음</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VideoView;
