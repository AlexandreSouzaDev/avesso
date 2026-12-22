import Collapse from 'bootstrap/js/dist/collapse';
import { useRef } from 'react';
import Logo from '../Logo.jsx';
import './header.css';

const links = [
  { href: '#dois-lados', label: 'Dois lados' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#processo', label: 'Processo' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export default function Header() {
  const menuRef = useRef(null);

  function closeMenu() {
    Collapse.getInstance(menuRef.current)?.hide();
  }

  return (
    <header className="topo sticky-top">
      <nav className="navbar navbar-expand-lg" aria-label="Principal">
        <div className="container-xxl">
          <a className="navbar-brand" href="#conteudo" aria-label="Avesso, início">
            <Logo />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
            aria-controls="menu"
            aria-expanded="false"
            aria-label="Menu"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="menu" ref={menuRef}>
            <ul className="navbar-nav ms-auto gap-lg-3">
              {links.map(({ href, label }) => (
                <li className="nav-item" key={href}>
                  <a className="nav-link" href={href} onClick={closeMenu}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="btn btn-linha topo__contato ms-lg-4"
              href="#contato"
              onClick={closeMenu}
            >
              Falar com o estúdio
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
