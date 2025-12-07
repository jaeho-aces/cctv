import React from 'react';
import { LayoutDashboard, Server, Settings, Activity, Users } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
    className?: string;
    activeItem: string;
    onNavigate: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ className, activeItem, onNavigate }) => {
    const navItems = [
        { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
        { id: 'cctv', label: 'CCTV 관리', icon: Server },
        { id: 'users', label: '사용자', icon: Users },
        { id: 'activity', label: '활동 로그', icon: Activity },
        { id: 'settings', label: '설정', icon: Settings },
    ];

    return (
        <aside className={clsx('sidebar', className)}>
            <div className="sidebar-header flex justify-center align-center">
                <div className="logo w-4/5 ">
                    <img src='/logo.svg' alt="Logo" />
                </div>
            </div>
            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        className={clsx('nav-item', { active: activeItem === item.id })}
                        onClick={() => onNavigate(item.id)}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
