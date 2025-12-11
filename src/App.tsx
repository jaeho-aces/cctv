
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Design1 from './components/designs/Design1';
import Design2 from './components/designs/Design2';
import Design3 from './components/designs/Design3';
import Design4 from './components/designs/Design4';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/design1" replace />} />
        <Route path="/design1" element={<Design1 />} />

        {/* Design 2 Routes */}
        <Route path="/design2" element={<Design2 />} />
        <Route path="/design2/server-status" element={<Design2 />} />
        <Route path="/design2/cctv-view" element={<Design2 />} />
        <Route path="/design2/cctv-manage" element={<Design2 />} />
        <Route path="/design2/manage/device" element={<Design2 />} />
        <Route path="/design2/manage/general" element={<Design2 />} />
        <Route path="/design2/manage/settings" element={<Design2 />} />

        <Route path="/design3" element={<Design3 />} />
        <Route path="/design4" element={<Design4 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
