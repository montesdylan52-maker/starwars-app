import { Link } from 'react-router-dom';
import CarruselImagenes from '../components/carruselimagenes';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-base-200">
      <div className="hero bg-base-100 py-16 px-4">
        <div className="hero-content text-center flex-col w-full max-w-2xl">
          <h1 className="text-4xl font-bold mb-4">Star Wars </h1>
          <p className="opacity-70 mb-6">
            Descubre personajes, planetas y naves del universo Star Wars.
          </p>
          <Link to="/characters" className="btn btn-primary">
            Ver todos los personajes
          </Link>
        </div>
      </div>

      <CarruselImagenes />
    </div>
  );
};

export default HomePage;