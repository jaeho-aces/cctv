import { useState } from 'react';
import Layout from '../layout/Layout';
import Dashboard from '../dashboard/Dashboard';
import CCTVPage from '../cctv/CCTVPage';
import ServerStatus from '../server/ServerStatus';
import ManagementPage from '../management/ManagementPage';

const Design1 = () => {
    const [activePage, setActivePage] = useState('dashboard');

    return (
        <Layout activeItem={activePage} onNavigate={setActivePage}>
            {activePage === 'dashboard' && <Dashboard />}
            {activePage === 'server-status' && <ServerStatus />}
            {activePage === 'cctv' && <CCTVPage />}
            {activePage === 'management' && <ManagementPage />}
        </Layout>
    );
};

export default Design1;
