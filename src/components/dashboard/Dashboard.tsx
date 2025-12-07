import React, { useState, useEffect } from 'react';
import { generateServerData, type ServerMetric } from '../../data/mockData';
import ServerCard from './ServerCard';
import ServerTable from './ServerTable';
import ViewToggle from './ViewToggle';
import StatusCharts from './StatusCharts';
import '../../styles/dashboard.css';

const Dashboard: React.FC = () => {
    const [view, setView] = useState<'grid' | 'table'>('grid');
    const [servers, setServers] = useState<ServerMetric[]>(() => generateServerData());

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
        <div className="dashboard-container !-mt-4 !gap-0">
            <div className="dashboard-header mb-4">
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.125rem' }}>서버 모니터링</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>영상 변환/분배 서버 실시간 상태</p>
                </div>
            </div>

            <StatusCharts />

            <div className='flex justify-end mb-2'>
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
