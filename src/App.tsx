import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Design1 from './components/designs/Design1';
import Design2 from './components/designs/Design2';
import Design3 from './components/designs/Design3';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/design1" replace />} />
        <Route path="/design1" element={<Design1 />} />
        <Route path="/design2" element={<Design2 />} />
        <Route path="/design3" element={<Design3 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
