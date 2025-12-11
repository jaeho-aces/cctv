import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, User, LayoutDashboard, Server, Settings, Activity, Users, Video } from 'lucide-react';
import clsx from 'clsx';

interface HeaderProps {
    title?: string;
    activeItem?: string;
    onNavigate?: (item: string) => void;
}

const Header: React.FC<HeaderProps> = ({ title = 'CCTV 영상 인터넷 제공 시스템', activeItem, onNavigate }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { id: 'dashboard', label: '시스템 현황', icon: LayoutDashboard },
        { id: 'server-status', label: '서버별 현황', icon: Activity },
        { id: 'cctv', label: '영상 보기', icon: Video },
        { id: 'management', label: '관리', icon: Settings }
    ];

    return (
        <header className="top-header" style={{ height: '70px' }}>
            <div className="header-left flex items-center gap-8">
                <div className="logo flex items-center gap-2">
                    <img src='/logo.svg' alt="Logo" style={{ height: '32px' }} />
                </div>

                {/* Horizontal Navigation */}
                {onNavigate && (
                    <nav className="flex items-center gap-2">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onNavigate(item.id)}
                                className={clsx(
                                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                                    activeItem === item.id
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                                )}
                            >
                                <item.icon size={18} />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </nav>
                )}
            </div>


            <div className="header-actions">
                <button className="icon-btn" style={{ color: 'var(--text-secondary)' }}>
                    <Search size={20} />
                </button>
                <button className="icon-btn" style={{ color: 'var(--text-secondary)' }}>
                    <Bell size={20} />
                </button>
                <div className="user-profile" style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-tertiary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-primary)'
                }}>
                    <User size={18} />
                </div>
            </div>
        </header>
    );
};

export default Header;
