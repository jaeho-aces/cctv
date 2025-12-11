import React from 'react';

import Header from './Header';
import '../../styles/layout.css';

interface LayoutProps {
    children: React.ReactNode;
    activeItem: string;
    onNavigate: (item: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeItem, onNavigate }) => {
    return (
        <div className="app-layout flex-col">
            <div className="main-content">
                <Header activeItem={activeItem} onNavigate={onNavigate} />
                <main className="page-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
