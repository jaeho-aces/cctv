import React from 'react';
import { Server, Cpu, HardDrive, Network, Clock, MapPin, Activity, AlertCircle, CheckCircle, AlertTriangle, Grid2X2, LayoutGrid } from 'lucide-react';
import '../../styles/server-status.css';

// Helper function to generate server data
const generateServerData = () => {
    const servers = [];
    const serverTypes = ['Media', 'Storage', 'Backup', 'Auth', 'Gateway', 'Database', 'Web', 'API', 'Cache', 'Monitor', 'Log', 'Stream', 'Encode', 'Proxy', 'Load-Balancer'];
    const statuses = ['normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'warning', 'error']; // 정상 비율 높게

    // 김천 본사 서버 78개
    for (let i = 1; i <= 78; i++) {
        const typeIndex = (i - 1) % serverTypes.length;
        const typeCount = Math.floor((i - 1) / serverTypes.length) + 1;
        const serverType = serverTypes[typeIndex];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        const baseCpu = status === 'error' ? 85 : status === 'warning' ? 70 : 30;
        const baseMemory = status === 'error' ? 88 : status === 'warning' ? 80 : 45;

        servers.push({
            id: i,
            name: `${serverType}-KC-${String(typeCount).padStart(2, '0')}`,
            location: '김천 본사',
            ip: `192.168.1.${100 + i}`,
            status: status,
            uptime: `${Math.floor(Math.random() * 300)}일 ${Math.floor(Math.random() * 24)}시간`,
            cpu: baseCpu + Math.floor(Math.random() * 15),
            memory: baseMemory + Math.floor(Math.random() * 20),
            disk: 30 + Math.floor(Math.random() * 60),
            network: 50 + Math.floor(Math.random() * 200),
        });
    }

    // 교통 센터 서버 51개
    for (let i = 1; i <= 51; i++) {
        const typeIndex = (i - 1) % serverTypes.length;
        const typeCount = Math.floor((i - 1) / serverTypes.length) + 1;
        const serverType = serverTypes[typeIndex];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        const baseCpu = status === 'error' ? 85 : status === 'warning' ? 70 : 30;
        const baseMemory = status === 'error' ? 88 : status === 'warning' ? 80 : 45;

        servers.push({
            id: 78 + i,
            name: `${serverType}-TC-${String(typeCount).padStart(2, '0')}`,
            location: '교통 센터',
            ip: `192.168.2.${100 + i}`,
            status: status,
            uptime: `${Math.floor(Math.random() * 300)}일 ${Math.floor(Math.random() * 24)}시간`,
            cpu: baseCpu + Math.floor(Math.random() * 15),
            memory: baseMemory + Math.floor(Math.random() * 20),
            disk: 30 + Math.floor(Math.random() * 60),
            network: 50 + Math.floor(Math.random() * 200),
        });
    }

    return servers;
};

const servers = generateServerData();

// Status badge component
const StatusBadge = ({ status }: { status: string }) => {
    const config = {
        normal: { icon: CheckCircle, label: '정상', className: 'status-badge-normal' },
        warning: { icon: AlertTriangle, label: '경고', className: 'status-badge-warning' },
        error: { icon: AlertCircle, label: '장애', className: 'status-badge-error' },
    };

    const { icon: Icon, label, className } = config[status as keyof typeof config] || config.normal;

    return (
        <div className={`status-badge ${className}`}>
            <Icon size={14} />
            <span>{label}</span>
        </div>
    );
};

// Metric gauge component
const MetricGauge = ({ label, value, icon: Icon, color }: { label: string; value: number; icon: any; color: string }) => {
    const getStatusColor = () => {
        if (value >= 90) return '#EF4444';
        if (value >= 75) return '#F59E0B';
        return color;
    };

    return (
        <div className="metric-gauge">
            <div className="metric-header">
                <Icon size={16} className="metric-icon" style={{ color }} />
                <span className="metric-label">{label}</span>
            </div>
            <div className="metric-value-container">
                <span className="metric-value" style={{ color: getStatusColor() }}>{value}%</span>
                <div className="metric-bar">
                    <div
                        className="metric-bar-fill"
                        style={{
                            width: `${value}%`,
                            backgroundColor: getStatusColor()
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

// Server card component
const ServerCard = ({ server, viewMode }: { server: typeof servers[0], viewMode: 'large' | 'small' }) => {
    return (
        <div className={`server-card ${viewMode === 'small' ? 'p-3' : 'p-4'}`}>
            <div className="server-card-header mb-2">
                <div className="server-info">
                    <div className="server-icon">
                        <Server size={viewMode === 'small' ? 16 : 20} />
                    </div>
                    <div>
                        <h3 className="server-name">{server.name}</h3>
                        {viewMode === 'large' && (
                            <div className="server-meta">
                                <MapPin size={10} />
                                <span>{server.location}</span>
                                <span className="separator">•</span>
                                <span>{server.ip}</span>
                            </div>
                        )}
                    </div>
                </div>
                <StatusBadge status={server.status} />
            </div>

            {viewMode === 'large' && (
                <div className="server-uptime mb-3">
                    <Clock size={12} />
                    <span>{server.uptime}</span>
                </div>
            )}

            {viewMode === 'large' && (
                <div className="metrics-grid">
                    <MetricGauge label="CPU" value={server.cpu} icon={Cpu} color="#3B82F6" />
                    <MetricGauge label="메모리" value={server.memory} icon={Activity} color="#10B981" />
                    <MetricGauge label="디스크" value={server.disk} icon={HardDrive} color="#F59E0B" />
                    <div className="metric-gauge">
                        <div className="metric-header">
                            <Network size={16} className="metric-icon" style={{ color: '#8B5CF6' }} />
                            <span className="metric-label">네트워크</span>
                        </div>
                        <div className="metric-value-container">
                            <span className="metric-value" style={{ color: '#8B5CF6' }}>{server.network} MB/s</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Main component
const ServerStatus: React.FC = () => {
    const [locationFilter, setLocationFilter] = React.useState<'all' | '김천 본사' | '교통 센터'>('all');
    const [viewMode, setViewMode] = React.useState<'large' | 'small'>('large');

    const filteredServers = locationFilter === 'all'
        ? servers
        : servers.filter(s => s.location === locationFilter);

    const normalCount = filteredServers.filter(s => s.status === 'normal').length;
    const warningCount = filteredServers.filter(s => s.status === 'warning').length;
    const errorCount = filteredServers.filter(s => s.status === 'error').length;

    return (
        <div className="server-status-container">
            {/* Header */}
            <div className="server-status-header">
                <div>
                    <h2 className="page-title">서버별 현황</h2>
                    <p className="page-subtitle">실시간 서버 모니터링 및 성능 분석</p>
                </div>
                <div className="status-summary">
                    <div className="summary-item summary-normal">
                        <CheckCircle size={18} />
                        <span>정상 {normalCount}</span>
                    </div>
                    <div className="summary-item summary-warning">
                        <AlertTriangle size={18} />
                        <span>경고 {warningCount}</span>
                    </div>
                    <div className="summary-item summary-error">
                        <AlertCircle size={18} />
                        <span>장애 {errorCount}</span>
                    </div>
                </div>
            </div>

            {/* Controls Bar */}
            <div className="controls-bar flex items-center justify-between mb-6">
                {/* Location Filter */}
                <div className="location-filter">
                    <button
                        className={`filter-btn ${locationFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setLocationFilter('all')}
                    >
                        전체 ({servers.length})
                    </button>
                    <button
                        className={`filter-btn ${locationFilter === '김천 본사' ? 'active' : ''}`}
                        onClick={() => setLocationFilter('김천 본사')}
                    >
                        김천 본사 ({servers.filter(s => s.location === '김천 본사').length})
                    </button>
                    <button
                        className={`filter-btn ${locationFilter === '교통 센터' ? 'active' : ''}`}
                        onClick={() => setLocationFilter('교통 센터')}
                    >
                        교통 센터 ({servers.filter(s => s.location === '교통 센터').length})
                    </button>
                </div>

                {/* View Mode Toggle */}
                <div className="view-mode-toggle bg-white p-1 rounded-lg flex gap-1 shadow-sm border border-gray-100">
                    <button
                        className={`p-2 rounded-md transition-colors flex items-center gap-2 text-sm font-medium ${viewMode === 'large' ? 'bg-blue-50 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                        onClick={() => setViewMode('large')}
                    >
                        <LayoutGrid size={18} />
                        크게보기
                    </button>
                    <button
                        className={`p-2 rounded-md transition-colors flex items-center gap-2 text-sm font-medium ${viewMode === 'small' ? 'bg-blue-50 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                        onClick={() => setViewMode('small')}
                    >
                        <Grid2X2 size={18} />
                        작게보기
                    </button>
                </div>
            </div>

            {/* Server Grid */}
            <div className={`servers-grid view-mode-${viewMode}`}>
                {filteredServers.map(server => (
                    <ServerCard key={server.id} server={server} viewMode={viewMode} />
                ))}
            </div>
        </div>
    );
};

export default ServerStatus;
