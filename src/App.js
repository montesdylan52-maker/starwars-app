import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CharactersPage from './pages/CharactersPage.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CharactersPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

