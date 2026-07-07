import { Link } from 'react-router-dom';
import { Rocket, Globe2 } from 'lucide-react';
import CarruselImagenes from '../components/carruselimagenes';
import HeroesVillanos from '../components/HeroesVillanos';
import CarruselGenerico from '../../../components/CarruselGenerico';
import { getStarships, getPlanets } from '../services/starwars';
import { planetImages } from '../../../data/planetImages';
import { shipImages } from '../../../data/shipImages';

const HomePage = () => {
  return (
    <div className="min-h-screen relative">

      {/* Hero */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="hero py-16 px-4 relative">
          <div className="hero-content text-center flex-col w-full max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">Star Wars</h1>
            <p className="opacity-70 mb-6">
              Descubre personajes, planetas y naves del universo Star Wars.
            </p>
            <Link to="/characters" className="btn btn-primary">
              Ver todos los personajes
            </Link>
          </div>
        </div>
      </div>

      {/* Personajes */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative">
       <CarruselImagenes />
         <p className="text-center opacity-60 text-sm max-w-xl mx-auto -mt-6 mb-8 px-4">
          Héroes, villanos y droides: los rostros que definieron el destino
          de la galaxia a través de nueve episodios de guerra y esperanza.
      </p>
      </div>
      </div>

     {/* Naves */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative">
          <CarruselGenerico
            title="Naves destacadas"
            queryKey={['home-starships']}
            queryFn={() => getStarships(1)}
            Icon={Rocket}
            imageMap={shipImages}
            linkPrefix="/starship"
          />
          <p className="text-center opacity-60 text-sm max-w-xl mx-auto -mt-6 mb-4 px-4">
            Desde cazas rebeldes hasta cruceros imperiales, cada nave cuenta una parte
            distinta de la guerra que atraviesa la galaxia.
          </p>
          <div className="text-center mb-8">
            <Link to="/starships" className="btn btn-sm btn-outline">
              Ver todas las naves
            </Link>
          </div>
        </div>
      </div>

      {/* Planetas */}
    <div className="relative">
     <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
     <div className="relative">
        <CarruselGenerico
        title="Planetas destacados"
        queryKey={['home-planets']}
        queryFn={() => getPlanets(1)}
        Icon={Globe2}
       imageMap={planetImages}
        linkPrefix="/planet"
         />
         <p className="text-center opacity-60 text-sm max-w-xl mx-auto -mt-6 mb-4 px-4">
          De desiertos áridos a bosques cubiertos de nieve, cada mundo esconde
          su propia historia dentro del vasto universo de Star Wars.
       </p>
        <div className="text-center mb-8">
        <Link to="/planets" className="btn btn-sm btn-outline">
          Ver todos los planetas
          </Link>
         </div>
        </div>
      </div>

      {/* Héroes vs Villanos */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative">
          <HeroesVillanos />
        </div>
      </div>

    </div>
  );
};

export default HomePage;