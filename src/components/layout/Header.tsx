import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';

interface HeaderProps {
    title?: string;
}

const Header: React.FC<HeaderProps> = ({ title = 'Dashboard' }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const activeDesign = location.pathname.includes('design2') ? 'design2' : location.pathname.includes('design3') ? 'design3' : 'design1';

    return (
        <header className="top-header">
            <div className="header-left">
                <div className="header-title">{title}</div>
            </div>

            <div className="header-center" style={{ display: 'flex', gap: '1rem' }}>
                <button
                    className={`design-btn ${activeDesign === 'design1' ? 'active' : ''}`}
                    onClick={() => navigate('/design1')}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '0.375rem',
                        backgroundColor: activeDesign === 'design1' ? 'var(--accent-primary)' : 'transparent',
                        color: activeDesign === 'design1' ? '#fff' : 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}
                >
                    Design 1
                </button>
                <button
                    className={`design-btn ${activeDesign === 'design2' ? 'active' : ''}`}
                    onClick={() => navigate('/design2')}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '0.375rem',
                        backgroundColor: activeDesign === 'design2' ? 'var(--accent-primary)' : 'transparent',
                        color: activeDesign === 'design2' ? '#fff' : 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}
                >
                    Design 2
                </button>
                <button
                    className={`design-btn ${activeDesign === 'design3' ? 'active' : ''}`}
                    onClick={() => navigate('/design3')}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '0.375rem',
                        backgroundColor: activeDesign === 'design3' ? 'var(--accent-primary)' : 'transparent',
                        color: activeDesign === 'design3' ? '#fff' : 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}
                >
                    Design 3
                </button>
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
