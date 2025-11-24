import { useState } from 'react';
import {
    Activity,
    LayoutDashboard,
    Server,
    Settings,
    Bell,
    Video
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Dashboard from './design2/Dashboard';
import CCTV from './design2/CCTV';
import '../../styles/design2.css';


const Design2 = () => {
    const navigate = useNavigate();
    const [activePage, setActivePage] = useState<'dashboard' | 'cctv'>('dashboard');

    return (
        <div className="d2-container">
            {/* Sidebar */}
            <aside className="d2-sidebar">
                <div className="d2-sidebar-header">
                    <div className="d2-logo">
                        <Activity size={24} />
                        <span>NetGuard</span>
                    </div>
                </div>
                <nav className="d2-nav">
                    <button
                        onClick={() => setActivePage('dashboard')}
                        className={`d2-nav-item ${activePage === 'dashboard' ? 'active' : 'inactive'}`}
                        style={{ width: '100%', cursor: 'pointer', background: 'none', border: activePage === 'dashboard' ? '' : 'none', textAlign: 'left' }}
                    >
                        <LayoutDashboard size={20} />
                        <span className="font-medium">대시보드</span>
                    </button>
                    <button
                        onClick={() => setActivePage('cctv')}
                        className={`d2-nav-item ${activePage === 'cctv' ? 'active' : 'inactive'}`}
                        style={{ width: '100%', cursor: 'pointer', background: 'none', border: activePage === 'cctv' ? '' : 'none', textAlign: 'left' }}
                    >
                        <Video size={20} />
                        <span>CCTV 영상</span>
                    </button>
                    <a href="#" className="d2-nav-item inactive">
                        <Settings size={20} />
                        <span>설정</span>
                    </a>

                </nav>
            </aside>

            {/* Main Content */}
            <main className="d2-main">
                {/* Top Header */}
                <header className="d2-header">
                    <h1 className="text-xl font-semibold text-white">
                        {activePage === 'dashboard' ? '인프라 모니터링' : 'CCTV 관제'}
                    </h1>

                    {/* Design Switcher */}
                    <div className="flex items-center gap-2" style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                            onClick={() => navigate('/design1')}
                            className="d2-toggle-btn inactive"
                            style={{ cursor: 'pointer', border: '1px solid #334155' }}
                        >
                            Design 1
                        </button>
                        <button
                            className="d2-toggle-btn active"
                            style={{ cursor: 'default' }}
                        >
                            Design 2
                        </button>
                        <button
                            onClick={() => navigate('/design3')}
                            className="d2-toggle-btn inactive"
                            style={{ cursor: 'pointer', border: '1px solid #334155' }}
                        >
                            Design 3
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-400 hover:text-white rounded-full relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
                        </button>
                    </div>
                </header>

                {/* Content Area */}
                {activePage === 'dashboard' ? <Dashboard /> : <CCTV />}

            </main>
        </div>
    );
};

export default Design2;
