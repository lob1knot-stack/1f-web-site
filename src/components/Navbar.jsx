import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const links = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О компании' },
  { to: '/product', label: 'Продукт' },
  { to: '/clients', label: 'Клиенты' },
  { to: '/blog', label: 'Блог' },
  { to: '/contact', label: 'Контакты' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">1Ф</span>
          <span className="navbar__logo-text">Первая<strong>Форма</strong></span>
        </Link>

        {/* Desktop nav */}
        <nav className="navbar__nav">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href="tel:+74951234567" className="navbar__phone">+7 (495) 123-45-67</a>
          <Link to="/contact" className="btn btn-primary btn--sm">Демонстрация</Link>
        </div>

        {/* Burger */}
        <button className="navbar__burger" onClick={() => setOpen(v => !v)} aria-label="Меню">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile${open ? ' open' : ''}`}>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `navbar__mobile-link${isActive ? ' active' : ''}`}>
            {l.label}
          </NavLink>
        ))}
        <Link to="/contact" className="btn btn-primary" style={{marginTop:8}}>Демонстрация</Link>
      </div>
    </header>
  );
}
