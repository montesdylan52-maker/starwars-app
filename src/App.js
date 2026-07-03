import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import CharactersPage from './pages/CharactersPage.jsx';
import CharacterDetail from './pages/CharacterDetail.jsx';
import PlanetsPage from './pages/PlanetsPage.jsx';
import StarshipsPage from './pages/StarshipsPage.jsx';
import PostForm from './components/PostForm.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="/character/:id" element={<CharacterDetail />} />
        <Route path="/planets" element={<PlanetsPage />} />
        <Route path="/starships" element={<StarshipsPage />} />
        <Route path="/new-post" element={<PostForm />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;