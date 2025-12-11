import React, { useState } from 'react';
import TreeMenu from './TreeMenu';
import { mockTreeData } from '../../data/mockData';
import { Grid2X2, Grid3X3, LayoutGrid } from 'lucide-react';

type GridLayout = '2x2' | '3x3' | '4x4';

const VideoView: React.FC = () => {
    const [gridLayout, setGridLayout] = useState<GridLayout>('3x3');

    const getGridCount = () => {
        switch (gridLayout) {
            case '2x2': return 4;
            case '3x3': return 9;
            case '4x4': return 16;
        }
    };

    const getGridClass = () => {
        switch (gridLayout) {
            case '2x2': return 'grid-cols-2';
            case '3x3': return 'grid-cols-3';
            case '4x4': return 'grid-cols-4';
        }
    };

    return (
        <div className="video-view-container">
            <div className="tree-sidebar">
                <div className="tree-header">지역 / 서버</div>
                <div className="tree-content">
                    <TreeMenu items={mockTreeData} />
                </div>
            </div>
            <div className="video-grid-container">
                {/* Grid Layout Selector */}
                <div className="grid-layout-selector">
                    <span className="selector-label">화면 분할:</span>
                    <div className="layout-buttons">
                        <button
                            className={`layout-btn ${gridLayout === '2x2' ? 'active' : ''}`}
                            onClick={() => setGridLayout('2x2')}
                            title="2x2 (4분할)"
                        >
                            <Grid2X2 size={18} />
                            <span>2x2</span>
                        </button>
                        <button
                            className={`layout-btn ${gridLayout === '3x3' ? 'active' : ''}`}
                            onClick={() => setGridLayout('3x3')}
                            title="3x3 (9분할)"
                        >
                            <Grid3X3 size={18} />
                            <span>3x3</span>
                        </button>
                        <button
                            className={`layout-btn ${gridLayout === '4x4' ? 'active' : ''}`}
                            onClick={() => setGridLayout('4x4')}
                            title="4x4 (16분할)"
                        >
                            <LayoutGrid size={18} />
                            <span>4x4</span>
                        </button>
                    </div>
                </div>

                {/* Video Grid */}
                <div className={`video-grid ${getGridClass()}`}>
                    {Array.from({ length: getGridCount() }).map((_, i) => (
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
