import React from 'react';
import { type ServerMetric } from './mockData';

interface ServerTableProps {
    servers: ServerMetric[];
}

const ServerTable: React.FC<ServerTableProps> = ({ servers }) => {
    return (
        <div className="table-container">
            <table className="server-table">
                <thead>
                    <tr>
                        <th>Server Name</th>
                        <th>Location</th>
                        <th>CPU (%)</th>
                        <th>Memory (%)</th>
                        <th>Disk (%)</th>
                        <th>Network (Mbps)</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {servers.map((server) => (
                        <tr key={server.id}>
                            <td>{server.name}</td>
                            <td>{server.location}</td>
                            <td style={{ color: server.cpu > 80 ? 'var(--danger)' : 'inherit' }}>{server.cpu}%</td>
                            <td style={{ color: server.memory > 80 ? 'var(--danger)' : 'inherit' }}>{server.memory}%</td>
                            <td style={{ color: server.disk > 90 ? 'var(--danger)' : 'inherit' }}>{server.disk}%</td>
                            <td>{server.network}</td>
                            <td>
                                <span style={{
                                    color: server.status === 'active' ? 'var(--success)' : server.status === 'warning' ? 'var(--warning)' : 'var(--danger)',
                                    fontWeight: 500
                                }}>
                                    {server.status.toUpperCase()}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ServerTable;
