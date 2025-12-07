import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';

interface HeaderProps {
    title?: string;
}

const Header: React.FC<HeaderProps> = ({ title = 'CCTV 영상 인터넷 제공 시스템' }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const activeDesign = location.pathname.includes('design2') ? 'design2' : location.pathname.includes('design3') ? 'design3' : 'design1';

    return (
        <header className="top-header">
            <div className="header-left">
                <div className="header-title">{title}</div>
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
