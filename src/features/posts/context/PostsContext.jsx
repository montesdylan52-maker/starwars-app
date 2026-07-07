import { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'starwars-posts';

const seedPosts = [
  {
    id: 1,
    title: 'El Imperio se moviliza en el borde exterior',
    body: 'Fuentes de la Alianza Rebelde reportan actividad inusual de destructores estelares cerca de Hoth. Se recomienda precaución a las naves civiles en la zona.',
  },
  {
    id: 2,
    title: 'Nueva ruta comercial en el Núcleo',
    body: 'El Gremio de Comerciantes anunció la apertura de una ruta que conecta Coruscant con los mundos exteriores, reduciendo tiempos de viaje en un 30%.',
  },
  {
    id: 3,
    title: 'Avistamiento de un Jedi en Tatooine',
    body: 'Testigos locales aseguran haber visto a un hombre con una espada de luz enfrentando a cazarrecompensas cerca de Mos Eisley.',
  },
];

const PostsContext = createContext();

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : seedPosts;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  const addPost = (post) => {
    setPosts((prev) => [{ ...post, id: Date.now() }, ...prev]);
  };

  return (
    <PostsContext.Provider value={{ posts, addPost }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => useContext(PostsContext);