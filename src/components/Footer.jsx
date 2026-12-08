
const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <p>© {CURRENT_YEAR} Aparna Singh. Built with React.</p>
      <p>Designed & Engineered with purpose.</p>
    </footer>
  );
}

export default Footer;
