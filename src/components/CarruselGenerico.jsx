import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CarruselGenerico = ({ title, queryKey, queryFn, Icon, imageMap = {}, linkPrefix }) => {
  const scrollRef = useRef(null);
  const { data, isLoading } = useQuery({ queryKey, queryFn });

  const scroll = (direction) => {
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -260 : 260,
      behavior: 'smooth',
    });
  };

  const rawItems = data?.results || data?.result || [];
  const items = rawItems.slice(0, 10);

  return (
    <section className="py-10 px-4">
      <h2 className="text-2xl font-bold text-center mb-6">{title}</h2>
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
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card bg-base-100 shadow-md min-w-[220px] flex-shrink-0 animate-pulse">
                  <div className="h-40 bg-base-300" />
                  <div className="card-body p-3">
                    <div className="h-4 bg-base-300 rounded w-3/4" />
                  </div>
                </div>
              ))
            : items.map((item, index) => {
                const imageUrl = imageMap[item.uid];
                const name = item.name || item.properties?.name || 'Sin nombre';

                const CardContent = (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
                    whileTap={{ scale: 0.97 }}
                    className="card bg-base-100 shadow-md min-w-[220px] flex-shrink-0 hover-glow"
                  >
                    <div className="h-40 flex items-center justify-center bg-base-300 overflow-hidden">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Icon size={48} className="opacity-60" />
                      )}
                    </div>
                    <div className="card-body p-3">
                      <h3 className="card-title text-sm">{name}</h3>
                    </div>
                  </motion.div>
                );

                return linkPrefix ? (
                  <Link key={item.uid} to={`${linkPrefix}/${item.uid}`}>
                    {CardContent}
                  </Link>
                ) : (
                  <div key={item.uid}>{CardContent}</div>
                );
              })}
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

export default CarruselGenerico;