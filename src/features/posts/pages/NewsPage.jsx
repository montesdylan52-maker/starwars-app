import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { usePosts } from '../context/PostsContext';

const NewsPage = () => {
  const { posts } = usePosts();

  const [latest, ...rest] = posts;

  return (
    <div className="min-h-screen relative px-4 py-10">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="hero py-10"
        >
          <div className="hero-content text-center flex-col w-full max-w-2xl">
            <h1 className="text-4xl font-bold mb-2">Noticias de la Galaxia</h1>
            <p className="opacity-70 mb-4">
              Todo lo que pasa en la galaxia, contado por quienes lo viven.
            </p>
            <div className="badge badge-lg badge-outline badge-secondary">
              {posts.length} {posts.length === 1 ? 'noticia publicada' : 'noticias publicadas'}
            </div>
          </div>
        </motion.div>

        <div className="max-w-2xl mx-auto mb-8 text-center">
          <Link to="/new-post" className="btn btn-primary">
            Escribir noticia
          </Link>
        </div>

        {posts.length === 0 && (
          <p className="text-center opacity-70">
            Todavía no hay noticias publicadas. ¡Sé el primero!
          </p>
        )}

        {/* Noticia destacada */}
        <AnimatePresence mode="wait">
          {latest && (
            <motion.div
              key={latest.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl mx-auto mb-8"
            >
              <div className="card bg-base-100 shadow-xl border border-secondary/30 p-6">
                <span className="badge badge-secondary badge-sm mb-2 self-start">Última noticia</span>
                <h2 className="card-title text-2xl">{latest.title}</h2>
                <p className="opacity-80 mt-2">{latest.body}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Resto de noticias */}
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <AnimatePresence>
            {rest.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="card bg-base-100 shadow-md p-4"
              >
                <h2 className="card-title">{post.title}</h2>
                <p className="opacity-80 mt-2">{post.body}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default NewsPage;