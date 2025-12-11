import React from 'react';
import VideoView from './VideoView';
import '../../styles/cctv.css';

const CCTVPage: React.FC = () => {
    return (
        <div className="cctv-container">
            <div className="cctv-content">
                <VideoView />
            </div>
        </div>
    );
};

export default CCTVPage;
