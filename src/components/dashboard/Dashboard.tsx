import React, { useState, useEffect } from 'react';
import { generateMockData, type ServerMetric } from './mockData';
import ServerCard from './ServerCard';
import ServerTable from './ServerTable';
import ViewToggle from './ViewToggle';
import '../../styles/dashboard.css';

const Dashboard: React.FC = () => {
    const [view, setView] = useState<'grid' | 'table'>('grid');
    const [servers, setServers] = useState<ServerMetric[]>(() => generateMockData());

    useEffect(() => {
        // Simulate real-time updates
        const interval = setInterval(() => {
            setServers(prev => prev.map(server => ({
                ...server,
                cpu: Math.max(0, Math.min(100, server.cpu + Math.floor(Math.random() * 10) - 5)),
                memory: Math.max(0, Math.min(100, server.memory + Math.floor(Math.random() * 10) - 5)),
                network: Math.max(0, parseFloat((server.network + (Math.random() * 10 - 5)).toFixed(2))),
            })));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>Server Monitoring</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Real-time status of video transcoding servers</p>
                </div>
                <ViewToggle view={view} onToggle={setView} />
            </div>

            {view === 'grid' ? (
                <div className="server-grid">
                    {servers.map(server => (
                        <ServerCard key={server.id} server={server} />
                    ))}
                </div>
            ) : (
                <ServerTable servers={servers} />
            )}
        </div>
    );
};

export default Dashboard;
