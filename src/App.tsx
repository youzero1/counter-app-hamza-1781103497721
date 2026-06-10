import { Routes, Route } from 'react-router-dom';
import CounterPage from '@/pages/CounterPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CounterPage />} />
    </Routes>
  );
}
