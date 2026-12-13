// Versienummer van de release, zichtbaar onderaan elke pagina
const VERSIE = "versie 1";

function Footer() {
  return (
    <footer className="footer">
      <p>Portfolio – {VERSIE}</p>
    </footer>
  );
}

export default Footer;