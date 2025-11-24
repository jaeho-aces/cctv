import { useState } from 'react';
import Layout from '../layout/Layout';
import Dashboard from '../dashboard/Dashboard';
import CCTVPage from '../cctv/CCTVPage';

const Design1 = () => {
    const [activePage, setActivePage] = useState('dashboard');

    return (
        <Layout activeItem={activePage} onNavigate={setActivePage}>
            {activePage === 'dashboard' && <Dashboard />}
            {activePage === 'cctv' && <CCTVPage />}
        </Layout>
    );
};

export default Design1;
