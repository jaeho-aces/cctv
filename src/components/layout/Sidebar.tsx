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
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'cctv', label: 'CCTV Management', icon: Server },
        { id: 'users', label: 'Users', icon: Users },
        { id: 'activity', label: 'Activity', icon: Activity },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <aside className={clsx('sidebar', className)}>
            <div className="sidebar-header">
                <div className="logo">
                    <Activity size={24} className="text-accent-primary" style={{ color: 'var(--accent-primary)' }} />
                    <span>AdminPanel</span>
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
