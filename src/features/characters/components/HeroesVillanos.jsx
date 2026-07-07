import { Link } from 'react-router-dom';
import { characterImages } from '../../../data/characterImages';

const HeroesVillanos = () => {
  return (
    <section className="py-10 px-4">
      <h2 className="text-2xl font-bold text-center mb-2">Héroes y Villanos</h2>
      <p className="text-center opacity-70 max-w-2xl mx-auto mb-6 px-4">
        Dos caras de una misma historia: la de un padre y un hijo separados por el lado oscuro,
        y reunidos por la esperanza de la redención.
      </p>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-xl overflow-hidden shadow-lg">
        <div className="bg-gradient-to-br from-sky-900 to-slate-900 p-8 flex flex-col items-center text-center">
          <img
            src={characterImages[1]}
            alt="Luke Skywalker"
            className="w-32 h-32 rounded-full object-cover object-top border-4 border-sky-400 mb-4"
          />
          <h3 className="text-xl font-bold text-sky-300">Luke Skywalker</h3>
          <p className="opacity-80 text-sm mt-2 mb-4">
            Criado como granjero en Tatooine sin conocer sus orígenes, Luke se convierte en el
            último esperanza de la Alianza Rebelde tras entrenarse como Jedi bajo Obi-Wan Kenobi
            y, más tarde, el Maestro Yoda. A diferencia de generaciones anteriores de Jedi, Luke
            elige el camino de la compasión por sobre el combate: en su enfrentamiento final,
            se niega a matar a su propio padre, apostando en cambio a que aún queda algo de
            bondad en él. Esa decisión es la que finalmente logra lo que ningún ejército pudo:
            traer de vuelta a Anakin Skywalker desde dentro de la armadura de Darth Vader.
          </p>
          <Link to="/character/1" className="btn btn-sm btn-outline btn-info">
            Conocer personaje
          </Link>
        </div>

        <div className="bg-gradient-to-bl from-red-950 to-black p-8 flex flex-col items-center text-center">
          <img
            src={characterImages[4]}
            alt="Darth Vader"
            className="w-32 h-32 rounded-full object-cover object-top border-4 border-red-600 mb-4"
          />
          <h3 className="text-xl font-bold text-red-500">Darth Vader</h3>
          <p className="opacity-80 text-sm mt-2 mb-4">
            Antes de convertirse en el brazo ejecutor del Imperio Galáctico, Darth Vader fue
            Anakin Skywalker, un Jedi caído por el miedo a perder a quienes amaba. Transformado
            casi por completo en máquina tras su derrota frente a Obi-Wan, pasa años sirviendo
            al Emperador con puño de hierro, cazando a los últimos Jedi y a los líderes rebeldes.
            Es precisamente su enfrentamiento con Luke —el hijo que nunca supo que tendría la
            oportunidad de conocer— lo que reabre en él un conflicto interno que llevaba
            décadas enterrado, y que termina definiendo su destino final.
          </p>
          <Link to="/character/4" className="btn btn-sm btn-outline btn-error">
            Conocer personaje
          </Link>
        </div>
      </div>

      <p className="text-center opacity-60 text-sm max-w-2xl mx-auto mt-6 px-4">
        Su rivalidad no es solo la de un héroe contra un villano, sino la de dos versiones
        posibles de un mismo linaje: una que sucumbe al miedo y la ira, y otra que elige
        la esperanza incluso cuando todo indica que no hay nada que salvar.
      </p>
    </section>
  );
};

export default HeroesVillanos;