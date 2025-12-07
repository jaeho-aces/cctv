import React from 'react';
import { type ServerMetric } from '../../data/mockData';

interface ServerTableProps {
    servers: ServerMetric[];
}

const ServerTable: React.FC<ServerTableProps> = ({ servers }) => {
    return (
        <div className="table-container">
            <table className="server-table">
                <thead>
                    <tr>
                        <th>서버 이름</th>
                        <th>위치</th>
                        <th>CPU (%)</th>
                        <th>메모리 (%)</th>
                        <th>디스크 (%)</th>
                        <th>네트워크 (Mbps)</th>
                        <th>상태</th>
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
