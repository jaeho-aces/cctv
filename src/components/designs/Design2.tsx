import { useEffect, useState } from "react";
import { LayoutDashboard, Video, Bell, Settings } from "lucide-react";
import Dashboard from "./design2/Dashboard";
import CCTV from "./design2/CCTV";
import { useLocation, useNavigate } from "react-router-dom";

const Design2 = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [activePage, setActivePage] = useState<'dashboard' | 'cctv-view' | 'cctv-manage'>('dashboard');

    useEffect(() => {
        if (location.pathname === '/design2') {
            setActivePage('dashboard');
        } else if (location.pathname === '/design2/cctv-view') {
            setActivePage('cctv-view');
        } else if (location.pathname === '/design2/cctv-manage') {
            setActivePage('cctv-manage');
        }
    }, [location]);

    return (
        <div className="d2-container">
            {/* Sidebar */}
            <aside className="d2-sidebar">
                <div className="d2-sidebar-header">
                    <div className="d2-logo flex !justify-center !items-center">
                        <img src='/ci.svg' alt="Logo" className='h-4 mr-1' />
                        <p className='text-white font-medium text-xl/40'>한국도로공사</p>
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
                    {/* CCTV 메뉴 */}
                    <span className="d2-nav-item inactive" style={{ width: '100%', cursor: 'default', background: 'none', border: 'none', textAlign: 'left' }}>
                        <Video size={20} />
                        <span>CCTV 영상</span>
                    </span>
                    <div className="ml-4 flex flex-col gap-1">
                        <button
                            className={`d2-nav-item ${activePage === 'cctv-view' ? 'active' : 'inactive'}`}
                            style={{ width: '100%', cursor: 'pointer', background: 'none', border: activePage === 'cctv-view' ? '' : 'none', textAlign: 'left' }}
                            onClick={() => { navigate('/design2/cctv-view'); setActivePage('cctv-view'); }}
                        >
                            영상 보기
                        </button>
                        <button
                            className={`d2-nav-item ${activePage === 'cctv-manage' ? 'active' : 'inactive'}`}
                            style={{ width: '100%', cursor: 'pointer', background: 'none', border: activePage === 'cctv-manage' ? '' : 'none', textAlign: 'left' }}
                            onClick={() => { navigate('/design2/cctv-manage'); setActivePage('cctv-manage'); }}
                        >
                            장치 관리
                        </button>
                        <a href="#" className="d2-nav-item inactive" style={{ width: '100%', textAlign: 'left' }}>
                            일반 관리
                        </a>
                        <a href="#" className="d2-nav-item inactive" style={{ width: '100%', textAlign: 'left' }}>
                            주의사항
                        </a>
                    </div>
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
                        CCTV 영상 인터넷 제공 시스템
                    </h1>

                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-400 hover:text-white rounded-full relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
                        </button>
                    </div>
                </header>

                {/* Content Area */}
                {activePage === 'dashboard' ? <Dashboard /> : <CCTV activePage={activePage} />}

            </main>
        </div>
    );
};

export default Design2;
