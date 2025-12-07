import { useState, useEffect } from 'react';
import {
    Server,
    CheckCircle,
    AlertTriangle,
    AlertOctagon,
    LayoutGrid,
    List
} from 'lucide-react';
import '../../../styles/design2.css';
import { generateServerData, type ServerMetric } from '../../../data/mockData';

const Dashboard = () => {
    const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
    const [servers, setServers] = useState<ServerMetric[]>([]);

    // Data Generation
    useEffect(() => {
        setServers(generateServerData());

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

    // Helpers
    const getColor = (val: number) => {
        if (val > 90) return 'bg-rose-500';
        if (val > 70) return 'bg-amber-500';
        return 'bg-indigo-500';
    };

    const getStatusColor = (status: string) => {
        if (status === 'critical') return 'bg-rose-500';
        if (status === 'warning') return 'bg-amber-500';
        return 'bg-emerald-500';
    };

    const stats = {
        total: servers.length,
        active: servers.filter(s => s.status === 'active').length,
        warning: servers.filter(s => s.status === 'warning').length,
        critical: servers.filter(s => s.status === 'critical').length,
    };

    return (
        <div className="d2-content">
            {/* Stats Summary */}
            <div className="d2-stats-grid">
                {/* Total */}
                <div className="d2-card">
                    <div className="flex justify-between items-start" style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">전체 서버</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{stats.total}</h3>
                        </div>
                        <div className="d2-stat-icon bg-indigo-500-10 text-indigo-400">
                            <Server size={20} />
                        </div>
                    </div>
                </div>
                {/* Active */}
                <div className="d2-card">
                    <div className="flex justify-between items-start" style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">정상 가동</p>
                            <h3 className="text-2xl font-bold text-emerald-400 mt-1">{stats.active}</h3>
                        </div>
                        <div className="d2-stat-icon bg-emerald-500-10 text-emerald-400">
                            <CheckCircle size={20} />
                        </div>
                    </div>
                </div>
                {/* Warning */}
                <div className="d2-card">
                    <div className="flex justify-between items-start" style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">경고</p>
                            <h3 className="text-2xl font-bold text-amber-400 mt-1">{stats.warning}</h3>
                        </div>
                        <div className="d2-stat-icon bg-amber-500-10 text-amber-400">
                            <AlertTriangle size={20} />
                        </div>
                    </div>
                </div>
                {/* Critical */}
                <div className="d2-card">
                    <div className="flex justify-between items-start" style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">위험</p>
                            <h3 className="text-2xl font-bold text-rose-500 mt-1">{stats.critical}</h3>
                        </div>
                        <div className="d2-stat-icon bg-rose-500-10 text-rose-500">
                            <AlertOctagon size={20} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls & Title */}
            <div className="d2-controls">
                <h2 className="text-lg font-semibold text-white">실시간 리소스 현황</h2>
                <div className="d2-toggle-group">
                    <button
                        className={`d2-toggle-btn ${viewMode === 'grid' ? 'active' : 'inactive'}`}
                        onClick={() => setViewMode('grid')}
                    >
                        <LayoutGrid size={16} /> 차트 보기
                    </button>
                    <button
                        className={`d2-toggle-btn ${viewMode === 'table' ? 'active' : 'inactive'}`}
                        onClick={() => setViewMode('table')}
                    >
                        <List size={16} /> 테이블 보기
                    </button>
                </div>
            </div>

            {/* Grid View */}
            {viewMode === 'grid' && (
                <div className="d2-server-grid">
                    {servers.map(server => (
                        <div key={server.id} className="d2-server-card group">
                            <div className={`d2-status-bar ${getStatusColor(server.status)}`}></div>

                            <div className="flex justify-between items-center mb-4 pl-2" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingLeft: '0.5rem' }}>
                                <div>
                                    <h3 className="font-semibold text-white text-sm">{server.name}</h3>
                                    <p className="text-xs text-slate-500 font-mono mt-0.5">{server.ip}</p>
                                </div>
                                {server.status === 'critical' && <span className="flex h-2.5 w-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]"></span>}
                                {server.status === 'warning' && <span className="flex h-2.5 w-2.5 rounded-full bg-amber-500"></span>}
                                {server.status === 'active' && <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>}
                            </div>

                            <div className="space-y-4 pl-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '0.5rem' }}>
                                {/* CPU */}
                                <div>
                                    <div className="flex justify-between text-xs mb-1" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.75rem' }}>
                                        <span className="text-slate-400">CPU</span>
                                        <span className={`font-mono ${server.cpu > 90 ? 'text-rose-400' : 'text-slate-300'}`}>{server.cpu}%</span>
                                    </div>
                                    <div className="d2-progress-bg">
                                        <div className={`d2-progress-fill ${getColor(server.cpu)}`} style={{ width: `${server.cpu}%` }}></div>
                                    </div>
                                </div>
                                {/* Memory */}
                                <div>
                                    <div className="flex justify-between text-xs mb-1" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.75rem' }}>
                                        <span className="text-slate-400">Memory</span>
                                        <span className={`font-mono ${server.memory > 90 ? 'text-rose-400' : 'text-slate-300'}`}>{server.memory}%</span>
                                    </div>
                                    <div className="d2-progress-bg">
                                        <div className={`d2-progress-fill ${getColor(server.memory)}`} style={{ width: `${server.memory}%` }}></div>
                                    </div>
                                </div>
                                {/* Disk */}
                                <div>
                                    <div className="flex justify-between text-xs mb-1" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.75rem' }}>
                                        <span className="text-slate-400">Disk</span>
                                        <span className="font-mono text-slate-300">{server.disk}%</span>
                                    </div>
                                    <div className="d2-progress-bg">
                                        <div className="d2-progress-fill bg-emerald-500" style={{ width: `${server.disk}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Table View */}
            {viewMode === 'table' && (
                <div className="d2-table-container">
                    <div style={{ overflowX: 'auto' }}>
                        <table className="d2-table">
                            <thead>
                                <tr>
                                    <th>서버명 / IP</th>
                                    <th>상태</th>
                                    <th>CPU</th>
                                    <th>메모리</th>
                                    <th>디스크</th>
                                    <th style={{ textAlign: 'right' }}>트래픽</th>
                                </tr>
                            </thead>
                            <tbody>
                                {servers.map(server => (
                                    <tr key={server.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <div style={{ width: '2rem', height: '2rem', borderRadius: '0.25rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8' }}>
                                                    <Server size={16} />
                                                </div>
                                                <div>
                                                    <div>{server.name}</div>
                                                    <div className="text-slate-500" style={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>{server.ip}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span style={{
                                                display: 'inline-flex', alignItems: 'center', gap: '0.375rem', padding: '0.125rem 0.625rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 500,
                                                backgroundColor: server.status === 'critical' ? 'rgba(244, 63, 94, 0.1)' : server.status === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                                color: server.status === 'critical' ? '#fb7185' : server.status === 'warning' ? '#fbbf24' : '#34d399',
                                                border: `1px solid ${server.status === 'critical' ? 'rgba(244, 63, 94, 0.2)' : server.status === 'warning' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`
                                            }}>
                                                {server.status === 'critical' ? '위험' : (server.status === 'warning' ? '경고' : '정상')}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <span style={{ fontSize: '0.75rem', width: '2rem', textAlign: 'right' }}>{server.cpu}%</span>
                                                <div style={{ width: '6rem', height: '0.375rem', backgroundColor: '#334155', borderRadius: '9999px' }}>
                                                    <div className={`d2-progress-fill ${getColor(server.cpu)}`} style={{ width: `${server.cpu}%` }}></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <span style={{ fontSize: '0.75rem', width: '2rem', textAlign: 'right' }}>{server.memory}%</span>
                                                <div style={{ width: '6rem', height: '0.375rem', backgroundColor: '#334155', borderRadius: '9999px' }}>
                                                    <div className={`d2-progress-fill ${getColor(server.memory)}`} style={{ width: `${server.memory}%` }}></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <span style={{ fontSize: '0.75rem', width: '2rem', textAlign: 'right' }}>{server.disk}%</span>
                                                <div style={{ width: '6rem', height: '0.375rem', backgroundColor: '#334155', borderRadius: '9999px' }}>
                                                    <div className="d2-progress-fill bg-emerald-500" style={{ width: `${server.disk}%` }}></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ textAlign: 'right', fontFamily: 'monospace', color: '#cbd5e1' }}>
                                            {server.network} Mbps
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
