
import { useEffect, useState } from "react";
import { LayoutDashboard, Video, Bell, Activity, ChevronDown, ChevronRight, Monitor, Sliders, Settings as SettingsIcon } from "lucide-react";
import Dashboard from "./design2/Dashboard";
import CCTV from "./design2/CCTV";
import ServerStatus from "./design2/ServerStatus";
import DeviceManagement from "./design2/DeviceManagement";
import { useLocation, useNavigate } from "react-router-dom";

// Placeholder components for new pages
const GeneralManagePlaceholder = () => (
    <div className="d2-card h-full flex flex-col items-center justify-center text-slate-400">
        <Sliders size={48} className="mb-4 text-emerald-500" />
        <h2 className="text-xl font-bold text-white mb-2">일반 관리</h2>
        <p>사용자 및 시스템 일반 설정 화면입니다.</p>
    </div>
);

const SettingsPlaceholder = () => (
    <div className="d2-card h-full flex flex-col items-center justify-center text-slate-400">
        <SettingsIcon size={48} className="mb-4 text-slate-500" />
        <h2 className="text-xl font-bold text-white mb-2">설정</h2>
        <p>시스템 환경 설정 화면입니다.</p>
    </div>
);

// --- Navigation Item Component for Consistency ---
interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
    hasSubMenu?: boolean;
    isExpanded?: boolean;
    isSubItem?: boolean;
}

const NavItem = ({ icon, label, isActive, onClick, hasSubMenu, isExpanded, isSubItem }: NavItemProps) => {
    return (
        <button
            onClick={onClick}
            className={`d2-nav-item w-full justify-between ${isActive ? 'active' : 'inactive'} ${isSubItem ? '!pl-12 !py-2.5 !text-sm' : ''}`}
            style={isSubItem ? { background: isActive ? 'rgba(139, 92, 246, 0.1)' : 'transparent', border: 'none', boxShadow: 'none' } : {}}
        >
            <div className="flex items-center gap-3">
                {icon}
                <span className={isSubItem ? "font-normal" : "font-medium"}>{label}</span>
            </div>
            {hasSubMenu && (
                <div className="opacity-50">
                    {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </div>
            )}
        </button>
    );
};


const Design2 = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [activePage, setActivePage] = useState<'dashboard' | 'server-status' | 'cctv-view' | 'cctv-manage' | 'manage-device' | 'manage-general' | 'manage-settings'>('dashboard');
    const [isManageExpanded, setIsManageExpanded] = useState(false);

    useEffect(() => {
        const path = location.pathname;
        if (path === '/design2') {
            setActivePage('dashboard');
        } else if (path === '/design2/server-status') {
            setActivePage('server-status');
        } else if (path === '/design2/cctv-view') {
            setActivePage('cctv-view');
        } else if (path === '/design2/cctv-manage') {
            setActivePage('cctv-manage');
        } else if (path === '/design2/manage/device') {
            setActivePage('manage-device');
            setIsManageExpanded(true);
        } else if (path === '/design2/manage/general') {
            setActivePage('manage-general');
            setIsManageExpanded(true);
        } else if (path === '/design2/manage/settings') {
            setActivePage('manage-settings');
            setIsManageExpanded(true);
        }
    }, [location]);

    const isManageActive = activePage.startsWith('manage-');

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

                <nav className="d2-nav flex-1 overflow-y-auto custom-scrollbar !gap-2">
                    <NavItem
                        icon={<LayoutDashboard size={20} />}
                        label="시스템 현황"
                        isActive={activePage === 'dashboard'}
                        onClick={() => { navigate('/design2'); setActivePage('dashboard'); }}
                    />
                    <NavItem
                        icon={<Activity size={20} />}
                        label="서버별 현황"
                        isActive={activePage === 'server-status'}
                        onClick={() => { navigate('/design2/server-status'); setActivePage('server-status'); }}
                    />
                    <NavItem
                        icon={<Video size={20} />}
                        label="영상 보기"
                        isActive={activePage === 'cctv-view'}
                        onClick={() => { navigate('/design2/cctv-view'); setActivePage('cctv-view'); }}
                    />

                    {/* Management Section */}
                    <div className="flex flex-col gap-1">
                        <NavItem
                            icon={<SettingsIcon size={20} />}
                            label="관리"
                            isActive={isManageActive}
                            onClick={() => setIsManageExpanded(!isManageExpanded)}
                            isExpanded={isManageExpanded}
                        />

                        {/* Sub Menu with animation wrapper */}
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out flex flex-col gap-1`} style={{ maxHeight: isManageExpanded ? '200px' : '0', opacity: isManageExpanded ? 1 : 0 }}>
                            <NavItem
                                icon={<Monitor size={16} />}
                                label="장치 관리"
                                isActive={activePage === 'manage-device'}
                                onClick={() => { navigate('/design2/manage/device'); setActivePage('manage-device'); }}
                                isSubItem={true}
                            />
                            <NavItem
                                icon={<Sliders size={16} />}
                                label="일반 관리"
                                isActive={activePage === 'manage-general'}
                                onClick={() => { navigate('/design2/manage/general'); setActivePage('manage-general'); }}
                                isSubItem={true}
                            />
                            <NavItem
                                icon={<SettingsIcon size={16} />}
                                label="설정"
                                isActive={activePage === 'manage-settings'}
                                onClick={() => { navigate('/design2/manage/settings'); setActivePage('manage-settings'); }}
                                isSubItem={true}
                            />
                        </div>
                    </div>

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
                <div className="flex-1 overflow-hidden p-0 relative">
                    {activePage === 'dashboard' && <Dashboard />}
                    {activePage === 'server-status' && <ServerStatus />}
                    {activePage === 'cctv-view' && <CCTV activePage="cctv-view" />}
                    {activePage === 'cctv-manage' && <CCTV activePage="cctv-manage" />}

                    {/* New Management Pages */}
                    {activePage === 'manage-device' && <DeviceManagement />}
                    {activePage === 'manage-general' && <GeneralManagePlaceholder />}
                    {activePage === 'manage-settings' && <SettingsPlaceholder />}
                </div>

            </main>
        </div>
    );
};

export default Design2;
