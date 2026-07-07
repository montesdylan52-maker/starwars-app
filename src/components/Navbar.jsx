import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/characters', label: 'Personajes' },
    { to: '/planets', label: 'Planetas' },
    { to: '/starships', label: 'Naves' },
    { to: '/news', label: 'Noticias' },
  ];

  return (
    <div className="navbar bg-base-200 shadow-md mb-6 relative">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl" onClick={() => setMenuOpen(false)}>
          Star Wars App
        </Link>
      </div>

      {/* Links para pantallas medianas/grandes */}
      <div className="hidden md:flex gap-2">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="btn btn-ghost">
            {link.label}
          </Link>
        ))}
        <Link to="/new-post" className="btn btn-primary">+ Nuevo Post</Link>
      </div>

      {/* Botón hamburguesa para pantallas chicas */}
      <button
        className="btn btn-ghost md:hidden"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Abrir menú"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Menú desplegable móvil */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-base-200 shadow-md flex flex-col z-50 md:hidden">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="btn btn-ghost justify-start w-full rounded-none"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/new-post"
            className="btn btn-primary justify-start w-full rounded-none"
            onClick={() => setMenuOpen(false)}
          >
            + Nuevo Post
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;