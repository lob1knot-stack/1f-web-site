import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, Zap, Shield, BarChart3,
  Users, Globe, Award, Star
} from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Home.css';

/* ── animated counter ── */
function Counter({ end, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = Math.ceil(end / 60);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setVal(end); clearInterval(timer); }
          else setVal(start);
        }, 20);
      }
    }, { threshold: 0.5 });
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return <span ref={ref}>{val.toLocaleString('ru')}{suffix}</span>;
}

const features = [
  { icon: <Zap size={28}/>, title: 'Быстрый старт', desc: 'Запуск системы за 2 дня — без долгого внедрения и привлечения разработчиков.' },
  { icon: <Shield size={28}/>, title: 'Безопасность данных', desc: 'Хранение данных на серверах в России. Соответствие требованиям 152-ФЗ и ГОСТ.' },
  { icon: <BarChart3 size={28}/>, title: 'Аналитика в реальном времени', desc: 'Дашборды и отчёты без SQL-запросов. Контроль KPI на одном экране.' },
  { icon: <Users size={28}/>, title: 'Совместная работа', desc: 'Единое пространство для постановки задач, согласований и коммуникации.' },
  { icon: <Globe size={28}/>, title: 'Интеграции', desc: 'Коннекторы к 1С, SAP, Битрикс24, MS Teams, Telegram-боту и REST API.' },
  { icon: <Award size={28}/>, title: 'Российская разработка', desc: 'Включена в реестр отечественного ПО. Подходит для госструктур и импортозамещения.' },
];

const stats = [
  { end: 1200, suffix: '+', label: 'Клиентов' },
  { end: 350000, suffix: '+', label: 'Пользователей' },
  { end: 18, suffix: '', label: 'Лет на рынке' },
  { end: 99, suffix: '%', label: 'Uptime SLA' },
];

const testimonials = [
  { name: 'Алексей Соколов', role: 'CIO, «Ростелеком»', text: 'Первая Форма полностью заменила нам зоопарк из почты, Excel и мессенджеров. Теперь каждый процесс прозрачен и управляем.' },
  { name: 'Мария Федосеева', role: 'Директор по операциям, X5 Group', text: 'Внедрение заняло 3 дня. Эффект почувствовали уже в первый месяц: время согласования договоров сократилось в 4 раза.' },
  { name: 'Игорь Ларионов', role: 'IT-директор, «Газпромнефть»', text: 'Отечественная платформа с enterprise-функциональностью. Проходим сертификацию, никаких вопросов со стороны регуляторов.' },
];

const partners = ['Ростелеком', 'Сбербанк', 'Газпром', 'РЖД', 'X5 Group', 'Лукойл', 'ВТБ', 'Магнит'];

export default function Home() {
  useScrollAnimation();
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg-circles">
          <div className="circle c1"/><div className="circle c2"/><div className="circle c3"/>
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="badge badge-blue hero__badge">
              <CheckCircle2 size={14}/> Включена в реестр отечественного ПО
            </span>
            <h1 className="hero__title">
              Управляйте бизнес-процессами<br/>
              <span className="hero__title-accent">без хаоса и лишних инструментов</span>
            </h1>
            <p className="hero__sub">
              Первая Форма — российская low-code платформа для автоматизации задач,
              согласований и бизнес-процессов. Объединяет команды, данные и процессы в одном окне.
            </p>
            <ul className="hero__bullets">
              <li><CheckCircle2 size={16}/> Запуск за 2 дня, без программистов</li>
              <li><CheckCircle2 size={16}/> Интеграция с 1С, SAP, ERP-системами</li>
              <li><CheckCircle2 size={16}/> Хранение данных в России · 152-ФЗ</li>
            </ul>
            <div className="hero__cta">
              <Link to="/contact" className="btn btn-orange">
                Получить демонстрацию <ArrowRight size={18}/>
              </Link>
              <Link to="/product" className="btn btn-outline">
                Узнать больше
              </Link>
            </div>
          </div>
          <div className="hero__visual fade-in-right">
            <div className="hero__mockup">
              <div className="mockup__bar">
                <span className="dot red"/><span className="dot yellow"/><span className="dot green"/>
                <span className="mockup__url">app.1forma.ru</span>
              </div>
              <div className="mockup__body">
                <div className="mockup__sidebar">
                  {['Задачи', 'Процессы', 'Документы', 'Аналитика', 'Настройки'].map((l,i) => (
                    <div key={l} className={`mockup__nav-item${i===0?' active':''}`}>{l}</div>
                  ))}
                </div>
                <div className="mockup__main">
                  <div className="mockup__header-row">
                    <span className="mockup__page-title">Мои задачи</span>
                    <span className="mockup__btn-fake">+ Создать</span>
                  </div>
                  {[
                    { t:'Согласование договора с ООО «Альфа»', s:'В работе', c:'blue', p:70 },
                    { t:'Ежеквартальный отчёт — Q2 2024', s:'Готово', c:'green', p:100 },
                    { t:'Обновить регламент закупок', s:'Просрочено', c:'red', p:30 },
                    { t:'Аудит ИТ-инфраструктуры', s:'В работе', c:'blue', p:50 },
                  ].map(row => (
                    <div key={row.t} className="mockup__task-row">
                      <div className="mockup__task-text">{row.t}</div>
                      <span className={`mockup__status ${row.c}`}>{row.s}</span>
                      <div className="mockup__progress"><div style={{width:`${row.p}%`}} className={`mockup__progress-fill ${row.c}`}/></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map(s => (
              <div key={s.label} className="stat-card fade-in">
                <div className="stat-card__num"><Counter end={s.end} suffix={s.suffix}/></div>
                <div className="stat-card__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="section section-alt">
        <div className="container">
          <div className="text-center fade-in">
            <span className="section-label">Почему мы</span>
            <h2 className="section-title">Всё необходимое — в одной платформе</h2>
            <p className="section-sub">Замените разрозненные инструменты единым решением, которое растёт вместе с компанией.</p>
          </div>
          <div className="grid-3" style={{marginTop:48}}>
            {features.map((f, i) => (
              <div key={f.title} className="feature-card card fade-in" style={{transitionDelay:`${i*0.1}s`}}>
                <div className="feature-card__icon">{f.icon}</div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section">
        <div className="container">
          <div className="text-center fade-in">
            <span className="section-label">Отзывы</span>
            <h2 className="section-title">Нам доверяют лидеры рынка</h2>
          </div>
          <div className="grid-3" style={{marginTop:48}}>
            {testimonials.map((t, i) => (
              <div key={t.name} className="testimonial-card card fade-in" style={{transitionDelay:`${i*0.12}s`}}>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="var(--orange)" color="var(--orange)"/>)}
                </div>
                <p className="testimonial-text">«{t.text}»</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name[0]}{t.name.split(' ')[1][0]}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section className="section section-alt partners-section">
        <div className="container">
          <div className="text-center fade-in" style={{marginBottom:40}}>
            <span className="section-label">Партнёры и клиенты</span>
            <h2 className="section-title">Среди наших клиентов</h2>
          </div>
          <div className="partners-track fade-in">
            {[...partners, ...partners].map((p, i) => (
              <div key={i} className="partner-logo">{p}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="section cta-banner">
        <div className="container">
          <div className="cta-banner__inner fade-in">
            <div>
              <h2 className="cta-banner__title">Готовы автоматизировать процессы?</h2>
              <p className="cta-banner__sub">Запишитесь на бесплатную демонстрацию — покажем платформу на ваших задачах.</p>
            </div>
            <div className="cta-banner__actions">
              <Link to="/contact" className="btn btn-white">Получить демо <ArrowRight size={18}/></Link>
              <Link to="/product" className="btn" style={{color:'#fff', borderColor:'rgba(255,255,255,.4)', border:'2px solid rgba(255,255,255,.4)'}}>Изучить продукт</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
