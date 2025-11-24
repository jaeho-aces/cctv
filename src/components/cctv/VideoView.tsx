import React from 'react';
import TreeMenu, { type TreeItem } from './TreeMenu';

const mockTreeData: TreeItem[] = [
    {
        id: 's1',
        label: '172.16.13.21',
        type: 'server',
        children: [
            {
                id: 'r1',
                label: 'Seoul HQ',
                type: 'region',
                children: [
                    { id: 'sr1', label: 'Main Entrance', type: 'sub-region' },
                    { id: 'sr2', label: 'Lobby', type: 'sub-region' },
                ],
            },
            {
                id: 'r2',
                label: 'Busan Branch',
                type: 'region',
                children: [
                    { id: 'sr3', label: 'Parking Lot', type: 'sub-region' },
                ],
            },
        ],
    },
    {
        id: 's2',
        label: '172.16.13.22',
        type: 'server',
        children: [
            {
                id: 'r3',
                label: 'Gimcheon Office',
                type: 'region',
                children: [
                    { id: 'sr4', label: 'Server Room', type: 'sub-region' },
                ],
            },
        ],
    },
];

const VideoView: React.FC = () => {
    return (
        <div className="video-view-container">
            <div className="tree-sidebar">
                <div className="tree-header">Region / Server</div>
                <div className="tree-content">
                    <TreeMenu items={mockTreeData} />
                </div>
            </div>
            <div className="video-grid-container">
                <div className="video-grid">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="video-placeholder">
                            <div className="video-overlay">CAM-{i + 1}</div>
                            <span>No Signal</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VideoView;
