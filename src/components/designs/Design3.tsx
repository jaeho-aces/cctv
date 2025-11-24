import { useNavigate } from 'react-router-dom';

const Design3 = () => {
    const navigate = useNavigate();
    return (
        <div style={{ width: '100vw', height: '100vh', backgroundColor: '#e0e0e0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h1>Design 3</h1>
            <p>Empty Screen</p>
            <button onClick={() => navigate('/design1')} style={{ marginTop: '1rem', padding: '0.5rem 1rem', cursor: 'pointer' }}>
                Back to Design 1
            </button>
        </div>
    );
};

export default Design3;
