import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DiaryProvider } from './context/DiaryContext';
import HomePage from './pages/HomePage';
import AddDiaryPage from './pages/AddDiaryPage';
import EditDiaryPage from './pages/EditDiaryPage';
import './App.css';

function App() {
  return (
    <DiaryProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddDiaryPage />} />
          <Route path="/edit/:id" element={<EditDiaryPage />} />
        </Routes>
      </Router>
    </DiaryProvider>
  );
}

export default App;
