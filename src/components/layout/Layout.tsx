import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import '../../styles/layout.css';

interface LayoutProps {
    children: React.ReactNode;
    activeItem: string;
    onNavigate: (item: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeItem, onNavigate }) => {
    return (
        <div className="app-layout">
            <Sidebar activeItem={activeItem} onNavigate={onNavigate} />
            <div className="main-content">
                <Header />
                <main className="page-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
