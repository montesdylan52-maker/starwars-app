import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="navbar bg-base-200 shadow-md mb-6">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl">Star Wars App</Link>
      </div>
      <div className="flex gap-2">
        <Link to="/" className="btn btn-ghost">Inicio</Link>
        <Link to="/characters" className="btn btn-ghost">Personajes</Link>
        <Link to="/planets" className="btn btn-ghost">Planetas</Link>
        <Link to="/starships" className="btn btn-ghost">Naves</Link>
        <Link to="/news" className="btn btn-ghost">Noticias</Link>
        <Link to="/new-post" className="btn btn-primary">+ Nuevo Post</Link>
      </div>
    </div>
  );
};

export default Navbar;