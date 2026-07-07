import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { characterImages } from '../../../data/characterImages';

const mainCharacters = [
  { id: 1, name: 'Luke Skywalker' },
  { id: 4, name: 'Darth Vader' },
  { id: 5, name: 'Leia Organa' },
  { id: 10, name: 'Obi-Wan Kenobi' },
  { id: 14, name: 'Han Solo' },
  { id: 20, name: 'Yoda' },
];

const CarruselImagenes = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -260 : 260,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-10 px-4">
      <h2 className="text-2xl font-bold text-center mb-6">Personajes principales</h2>
      <div className="relative max-w-5xl mx-auto">
        <button
          onClick={() => scroll('left')}
          className="btn btn-circle btn-sm absolute left-0 top-1/2 -translate-y-1/2 z-10"
        >
          <ChevronLeft size={20} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth px-10 no-scrollbar"
        >
          {mainCharacters.map((char, index) => (
            <Link to={`/character/${char.id}`} key={char.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
                whileTap={{ scale: 0.97 }}
                className="card bg-base-100 shadow-md min-w-[220px] flex-shrink-0 hover-glow"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={characterImages[char.id]}
                    alt={char.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="card-body p-3">
                  <h3 className="card-title text-sm">{char.name}</h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="btn btn-circle btn-sm absolute right-0 top-1/2 -translate-y-1/2 z-10"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default CarruselImagenes;