import React from 'react';
import { type ServerMetric } from '../../data/mockData';

interface ServerCardProps {
    server: ServerMetric;
}

const MetricBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
    <div className="metric-row">
        <div className="metric-label">
            <span>{label}</span>
            <span>{value}%</span>
        </div>
        <div className="progress-bar-bg">
            <div
                className="progress-bar-fill"
                style={{ width: `${value}%`, backgroundColor: color }}
            />
        </div>
    </div>
);

const ServerCard: React.FC<ServerCardProps> = ({ server }) => {
    return (
        <div className="server-card">
            <div className="card-header">
                <div className="server-name">{server.name}</div>
                <div
                    className="server-status"
                    style={{
                        backgroundColor: server.status === 'active' ? 'var(--success)' : server.status === 'warning' ? 'var(--warning)' : 'var(--danger)',
                        boxShadow: `0 0 8px ${server.status === 'active' ? 'var(--success)' : server.status === 'warning' ? 'var(--warning)' : 'var(--danger)'}`
                    }}
                />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <MetricBar label="CPU" value={server.cpu} color="#3b82f6" />
                <MetricBar label="메모리" value={server.memory} color="#10b981" />
                <MetricBar label="디스크" value={server.disk} color="#f59e0b" />
                <MetricBar label="네트워크" value={Math.min(server.network, 100)} color="#8b5cf6" />
            </div>
        </div>
    );
};

export default ServerCard;
