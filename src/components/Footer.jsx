import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Phone, Mail, Link2, Play, MessageCircle } from 'lucide-react';
import './Footer.css';

const nav = [
  { label: 'Главная', to: '/' },
  { label: 'О компании', to: '/about' },
  { label: 'Продукт', to: '/product' },
  { label: 'Клиенты', to: '/clients' },
  { label: 'Блог', to: '/blog' },
  { label: 'Контакты', to: '/contact' },
];
const solutions = [
  'Управление задачами', 'BPM-процессы', 'Согласование документов',
  'Мобильное приложение', 'Интеграции', 'Аналитика и отчёты',
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <span className="footer__logo-icon">1Ф</span>
            <span>Первая<strong>Форма</strong></span>
          </Link>
          <p className="footer__desc">
            Российская платформа для автоматизации бизнес-процессов, управления задачами и командной работы.
          </p>
          <div className="footer__socials">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer__social"><Link2 size={18}/></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer__social"><Play size={18}/></a>
            <a href="https://t.me" target="_blank" rel="noreferrer" className="footer__social"><MessageCircle size={18}/></a>
          </div>
        </div>

        {/* Nav */}
        <div className="footer__col">
          <h4 className="footer__heading">Разделы</h4>
          {nav.map(l => <NavLink key={l.to} to={l.to} className="footer__link">{l.label}</NavLink>)}
        </div>

        {/* Solutions */}
        <div className="footer__col">
          <h4 className="footer__heading">Возможности</h4>
          {solutions.map(s => <span key={s} className="footer__link">{s}</span>)}
        </div>

        {/* Contacts */}
        <div className="footer__col">
          <h4 className="footer__heading">Контакты</h4>
          <a href="tel:+74951234567" className="footer__contact-item"><Phone size={16}/> +7 (495) 123-45-67</a>
          <a href="mailto:info@1forma.ru" className="footer__contact-item"><Mail size={16}/> info@1forma.ru</a>
          <span className="footer__contact-item"><MapPin size={16}/> Москва, ул. Льва Толстого, 16</span>
          <Link to="/contact" className="btn btn-orange" style={{marginTop:16, fontSize:14, padding:'10px 22px'}}>
            Получить демо
          </Link>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} ООО «Первая Форма». Все права защищены.</span>
          <span>ИНН 7704123456 · ОГРН 1077746123456</span>
        </div>
      </div>
    </footer>
  );
}
