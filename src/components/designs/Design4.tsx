import React, { useState, useEffect } from 'react';
import {
    ShieldCheck,
    Server,
    Monitor,
    Database,
    Activity,
    Settings,
    FileText,
    LayoutGrid,
    List,
    HardDrive,
    CheckCircle2,
    AlertTriangle,
    XCircle,
    ChevronRight,
    Home,
    User,
    Video,
} from 'lucide-react';
import Design4CCTV from './Design4CCTV';

// Generate mock server data similar to the original HTML script
const generateServers = () => {
    return Array.from({ length: 50 }, (_, i) => {
        const id = i + 1;
        const cpu = Math.floor(Math.random() * 95) + 5;
        const mem = Math.floor(Math.random() * 90) + 10;
        const disk = Math.floor(Math.random() * 80) + 20;
        const net = (Math.random() * 100).toFixed(1);
        let status = '정상';
        let statusClass = 'bg-green-100 text-green-700 border-green-200';
        if (cpu > 90 || mem > 90) {
            status = '장애';
            statusClass = 'bg-red-100 text-red-700 border-red-200';
        } else if (cpu > 70 || mem > 70) {
            status = '주의';
            statusClass = 'bg-orange-100 text-orange-700 border-orange-200';
        }
        return {
            id,
            name: `SVR-APP-${String(id).padStart(3, '0')}`,
            ip: `192.168.10.${100 + id}`,
            status,
            statusClass,
            cpu,
            mem,
            disk,
            net,
        };
    });
};

const getProgressColor = (val: number) => {
    if (val > 85) return 'bg-red-600';
    if (val > 60) return 'bg-orange-500';
    return 'bg-blue-600';
};

const Design4: React.FC = () => {
    const [view, setView] = useState<'grid' | 'table'>('grid');
    const [gridSize, setGridSize] = useState<'large' | 'small'>('large');
    const [activeMenu, setActiveMenu] = useState<'dashboard' | 'cctv'>('dashboard');
    const [servers, setServers] = useState<any[]>([]);

    useEffect(() => {
        setServers(generateServers());
    }, []);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-[#1b2a4e] text-gray-300 flex flex-col shadow-lg z-20">
                <div className="h-14 flex items-center px-5 bg-[#15203b] border-b border-[#2d3a5d]">
                    <div className="flex items-center gap-2 font-bold text-white text-lg tracking-tight">
                        <ShieldCheck className="w-6 h-6" />
                        <span>통합관제시스템</span>
                    </div>
                </div>
                <nav className="flex-1 overflow-y-auto py-4">
                    <div className="px-4 mb-2 text-xs font-bold text-gray-500 uppercase">모니터링</div>
                    <ul>
                        <li>
                            <a
                                href="#"
                                className={`flex items-center gap-3 px-5 py-3 transition-colors ${activeMenu === 'dashboard'
                                    ? 'text-white bg-[#263b69] border-l-4 border-blue-400'
                                    : 'hover:bg-[#263b69] hover:text-white border-l-4 border-transparent'
                                    }`}
                                onClick={(e) => { e.preventDefault(); setActiveMenu('dashboard'); }}
                            >
                                <Monitor className="w-4 h-4" />
                                <span>서버 현황</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className={`flex items-center gap-3 px-5 py-3 transition-colors ${activeMenu === 'cctv'
                                    ? 'text-white bg-[#263b69] border-l-4 border-blue-400'
                                    : 'hover:bg-[#263b69] hover:text-white border-l-4 border-transparent'
                                    }`}
                                onClick={(e) => { e.preventDefault(); setActiveMenu('cctv'); }}
                            >
                                <Video className="w-4 h-4" />
                                <span>CCTV 관리</span>
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-[#263b69] hover:text-white transition-colors border-l-4 border-transparent">
                                <Database className="w-4 h-4" />
                                <span>데이터베이스</span>
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-[#263b69] hover:text-white transition-colors border-l-4 border-transparent">
                                <Activity className="w-4 h-4" />
                                <span>트래픽 분석</span>
                            </a>
                        </li>
                    </ul>
                    <div className="px-4 mt-6 mb-2 text-xs font-bold text-gray-500 uppercase">시스템 관리</div>
                    <ul>
                        <li>
                            <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-[#263b69] hover:text-white transition-colors">
                                <Settings className="w-4 h-4" />
                                <span>환경 설정</span>
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-3 px-5 py-3 hover:bg-[#263b69] hover:text-white transition-colors">
                                <FileText className="w-4 h-4" />
                                <span>로그 조회</span>
                            </a>
                        </li>
                    </ul>
                </nav>
                <div className="p-4 bg-[#15203b] text-xs text-gray-500 text-center border-t border-[#2d3a5d]">
                    ⓒ SYSTEM ADMIN CORP.<br />All rights reserved.
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-14 bg-white border-b border-gray-300 flex items-center justify-between px-6 shadow-sm z-10">
                    <div className="flex items-center text-gray-500 text-xs">
                        <Home className="w-3.5 h-3.5 mr-1" />
                        <span>홈</span>
                        <ChevronRight className="w-3 h-3 mx-1" />
                        <span>모니터링</span>
                        <ChevronRight className="w-3 h-3 mx-1" />
                        <span className="font-bold text-gray-700">
                            {activeMenu === 'dashboard' ? '서버 현황' : 'CCTV 관리'}
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-xs text-gray-500">최종 갱신: <span className="font-mono text-gray-800">{new Date().toLocaleString('ko-KR')}</span></span>
                        <div className="h-4 w-px bg-gray-300" />
                        <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                                <User className="w-4 h-4" />
                            </span>
                            <span className="font-medium text-gray-700">관리자님</span>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                {activeMenu === 'dashboard' ? (
                    <>
                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 p-4">
                            <div className="bg-white rounded border border-gray-300 p-4 flex items-center justify-between shadow-sm relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600" />
                                <div>
                                    <p className="text-gray-500 font-medium mb-1 text-xs">전체 서버</p>
                                    <h3 className="text-2xl font-bold text-gray-800">12 <span className="text-sm font-normal text-gray-500">대</span></h3>
                                </div>
                                <div className="w-10 h-10 bg-blue-50 rounded flex items-center justify-center text-blue-600">
                                    <Server className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="bg-white rounded border border-gray-300 p-4 flex items-center justify-between shadow-sm relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-600" />
                                <div>
                                    <p className="text-gray-500 font-medium mb-1 text-xs">정상 가동</p>
                                    <h3 className="text-2xl font-bold text-gray-800">10 <span className="text-sm font-normal text-gray-500">대</span></h3>
                                </div>
                                <div className="w-10 h-10 bg-green-50 rounded flex items-center justify-center text-green-600">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="bg-white rounded border border-gray-300 p-4 flex items-center justify-between shadow-sm relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500" />
                                <div>
                                    <p className="text-gray-500 font-medium mb-1 text-xs">경고 발생</p>
                                    <h3 className="text-2xl font-bold text-gray-800">1 <span className="text-sm font-normal text-gray-500">대</span></h3>
                                </div>
                                <div className="w-10 h-10 bg-orange-50 rounded flex items-center justify-center text-orange-500">
                                    <AlertTriangle className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="bg-white rounded border border-gray-300 p-4 flex items-center justify-between shadow-sm relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600" />
                                <div>
                                    <p className="text-gray-500 font-medium mb-1 text-xs">장애 발생</p>
                                    <h3 className="text-2xl font-bold text-red-600">1 <span className="text-sm font-normal text-gray-500">대</span></h3>
                                </div>
                                <div className="w-10 h-10 bg-red-50 rounded flex items-center justify-center text-red-600">
                                    <XCircle className="w-5 h-5" />
                                </div>
                            </div>
                        </div>

                        {/* View Toggle */}
                        <div className='flex justify-between items-center'>
                            {view === 'grid' && (
                                <div className="flex border border-gray-300 rounded bg-gray-50 mb-2 mx-4">
                                    <button
                                        id="btn-large"
                                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-l border-r border-gray-300 ${gridSize === 'large'
                                            ? 'bg-white text-blue-700 shadow-sm'
                                            : 'text-gray-500 hover:bg-gray-100'
                                            }`}
                                        onClick={() => setGridSize('large')}
                                    >
                                        크게 보기
                                    </button>
                                    <button
                                        id="btn-small"
                                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-r ${gridSize === 'small'
                                            ? 'bg-white text-blue-700 shadow-sm'
                                            : 'text-gray-500 hover:bg-gray-100'
                                            }`}
                                        onClick={() => setGridSize('small')}
                                    >
                                        작게 보기
                                    </button>
                                </div>
                            )}

                            <div className="flex border border-gray-300 rounded bg-gray-50 mb-2 mx-4 ml-auto">
                                <button
                                    id="btn-grid"
                                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-l border-r border-gray-300 ${view === 'grid'
                                        ? 'bg-white text-blue-700 shadow-sm'
                                        : 'text-gray-500 hover:bg-gray-100'
                                        }`}
                                    onClick={() => setView('grid')}
                                >
                                    <LayoutGrid className="w-3.5 h-3.5" /> 카드 보기
                                </button>
                                <button
                                    id="btn-table"
                                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-r ${view === 'table'
                                        ? 'bg-white text-blue-700 shadow-sm'
                                        : 'text-gray-500 hover:bg-gray-100'
                                        }`}
                                    onClick={() => setView('table')}
                                >
                                    <List className="w-3.5 h-3.5" /> 리스트 보기
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-auto bg-white border border-gray-300 rounded-b-md p-5 shadow-sm min-h-[500px] mx-4 mb-4">
                            {view === 'grid' ? (
                                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${gridSize === 'large' ? 'xl:grid-cols-4' : 'xl:grid-cols-10'
                                    }`}>
                                    {servers.map(server => (
                                        <div key={server.id} className="border border-gray-300 rounded bg-white hover:border-blue-400 hover:shadow-md transition-all p-2">
                                            {/* Card Header */}
                                            <div className="bg-gray-50 p-2 border-b border-gray-200 flex justify-between items-center">
                                                <div className="font-bold text-gray-800 text-sm">
                                                    {server.name}
                                                </div>
                                                <span className={`px-2 py-0.5 text-xs font-bold rounded border ${server.statusClass}`}>{server.status}</span>
                                            </div>
                                            {/* Card Body */}
                                            <div className="p-2 space-y-2">
                                                <div className="text-xs text-gray-500 mb-2 flex justify-between">
                                                    <span>IP: <span className="font-mono text-gray-700">{server.ip}</span></span>
                                                </div>
                                                <div className="flex items-center justify-between text-xs mb-1">
                                                    <span className="w-12 text-gray-600">CPU</span>
                                                    <div className="flex-1 mx-2 bg-gray-200 rounded-sm h-3 overflow-hidden border border-gray-300">
                                                        <div className={`${getProgressColor(server.cpu)} h-full`} style={{ width: `${server.cpu}%` }} />
                                                    </div>
                                                    <span className={`w-8 text-right font-mono font-bold ${server.cpu > 80 ? 'text-red-600' : 'text-gray-700'}`}>{server.cpu}%</span>
                                                </div>
                                                <div className="flex items-center justify-between text-xs mb-1">
                                                    <span className="w-12 text-gray-600">MEM</span>
                                                    <div className="flex-1 mx-2 bg-gray-200 rounded-sm h-3 overflow-hidden border border-gray-300">
                                                        <div className={`${getProgressColor(server.mem)} h-full`} style={{ width: `${server.mem}%` }} />
                                                    </div>
                                                    <span className={`w-8 text-right font-mono font-bold ${server.mem > 80 ? 'text-red-600' : 'text-gray-700'}`}>{server.mem}%</span>
                                                </div>
                                                <div className="flex items-center justify-between text-xs mb-1">
                                                    <span className="w-12 text-gray-600">DISK</span>
                                                    <div className="flex-1 mx-2 bg-gray-200 rounded-sm h-3 overflow-hidden border border-gray-300">
                                                        <div className="bg-gray-500 h-full" style={{ width: `${server.disk}%` }} />
                                                    </div>
                                                    <span className="w-8 text-right font-mono text-gray-700">{server.disk}%</span>
                                                </div>
                                                <div className="flex items-center justify-between text-xs mb-1">
                                                    <span className="flex-1 text-gray-600">Network Traffic</span>
                                                    <span className="flex-1 text-right font-mono text-gray-700">{server.net} Mbps</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse admin-table">
                                        <thead>
                                            <tr>
                                                <th className="px-4 py-3 w-12 text-center">No.</th>
                                                <th className="px-4 py-3">서버명 (Hostname)</th>
                                                <th className="px-4 py-3">IP 주소</th>
                                                <th className="px-4 py-3 text-center">상태</th>
                                                <th className="px-4 py-3 w-32">CPU 사용률</th>
                                                <th className="px-4 py-3 w-32">메모리 사용률</th>
                                                <th className="px-4 py-3 w-32">디스크</th>
                                                <th className="px-4 py-3 text-right">네트워크 트래픽</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-gray-700 text-sm">
                                            {servers.map(server => (
                                                <tr key={server.id}>
                                                    <td className="px-4 py-3 text-center text-gray-500">{server.id}</td>
                                                    <td className="px-4 py-3 font-medium text-gray-800">{server.name}</td>
                                                    <td className="px-4 py-3 font-mono text-gray-600">{server.ip}</td>
                                                    <td className="px-4 py-3 text-center">
                                                        <span className={`inline-block px-2 py-0.5 text-xs font-bold rounded border ${server.statusClass}`}>{server.status}</span>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-full bg-gray-200 rounded-sm h-2.5 overflow-hidden border border-gray-300">
                                                                <div className={`${getProgressColor(server.cpu)} h-full`} style={{ width: `${server.cpu}%` }} />
                                                            </div>
                                                            <span className="text-xs font-mono w-8 text-right {server.cpu > 80 ? 'text-red-600' : 'text-gray-700'}">{server.cpu}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-full bg-gray-200 rounded-sm h-2.5 overflow-hidden border border-gray-300">
                                                                <div className={`${getProgressColor(server.mem)} h-full`} style={{ width: `${server.mem}%` }} />
                                                            </div>
                                                            <span className="text-xs font-mono w-8 text-right {server.mem > 80 ? 'text-red-600' : 'text-gray-700'}">{server.mem}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-full bg-gray-200 rounded-sm h-2.5 overflow-hidden border border-gray-300">
                                                                <div className="bg-gray-500 h-full" style={{ width: `${server.disk}%` }} />
                                                            </div>
                                                            <span className="text-xs font-mono w-8 text-right text-gray-700">{server.disk}%</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-mono text-gray-700">{server.net} Mbps</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <Design4CCTV />
                )}
            </main>
        </div>
    );
};

export default Design4;
