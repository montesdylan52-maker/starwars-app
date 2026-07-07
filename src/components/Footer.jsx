const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer footer-center bg-base-200 text-base-content p-6 mt-16">
      <div>
        <p className="font-semibold">
          Star Wars Explorer — Proyecto de prueba técnica
        </p>
        <p className="text-sm opacity-70">
          Desarrollado por Dylan Montes © {currentYear}
        </p>
      </div>
    </footer>
  );
};

export default Footer;