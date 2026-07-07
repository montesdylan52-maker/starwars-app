import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import StarfieldBackground from './components/StarfieldBackground.jsx';
import HomePage from './features/characters/pages/HomePage.jsx';
import CharactersPage from './features/characters/pages/CharactersPage.jsx';
import CharacterDetail from './features/characters/pages/CharacterDetail.jsx';
import PlanetsPage from './features/planets/pages/PlanetsPage.jsx';
import StarshipsPage from './features/starships/pages/StarshipsPage.jsx';
import PostForm from './features/posts/components/PostForm.jsx';
import NewsPage from './features/posts/pages/NewsPage.jsx';
import { PostsProvider } from './features/posts/context/PostsContext.jsx';
import { ToastContainer } from 'react-toastify';
import PlanetDetail from './features/planets/pages/PlanetDetail.jsx';
import StarshipDetail from './features/starships/pages/StarshipDetail.jsx';
import 'react-toastify/dist/ReactToastify.css';

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/characters" element={<PageTransition><CharactersPage /></PageTransition>} />
        <Route path="/character/:id" element={<PageTransition><CharacterDetail /></PageTransition>} />
        <Route path="/planets" element={<PageTransition><PlanetsPage /></PageTransition>} />
        <Route path="/starships" element={<PageTransition><StarshipsPage /></PageTransition>} />
        <Route path="/new-post" element={<PageTransition><PostForm /></PageTransition>} />
        <Route path="/news" element={<PageTransition><NewsPage /></PageTransition>} />
        <Route path="/planet/:id" element={<PageTransition><PlanetDetail /></PageTransition>} />
        <Route path="/starship/:id" element={<PageTransition><StarshipDetail /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <PostsProvider>
      <BrowserRouter>
        <StarfieldBackground />
        <Navbar />
        <ToastContainer position="top-right" autoClose={3000} theme="dark" />
        <AnimatedRoutes />
        <Footer />
      </BrowserRouter>
    </PostsProvider>
  );
};

export default App;