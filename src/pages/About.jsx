import React from 'react';
import { Target, Eye, Heart, Award, Users, Globe, TrendingUp } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './About.css';

const timeline = [
  { year: '2006', title: 'Основание компании', desc: 'Первая Форма основана в Москве командой разработчиков с опытом в корпоративных информационных системах.' },
  { year: '2010', title: 'Первые крупные клиенты', desc: 'Платформу внедрили первые компании с численностью более 1 000 сотрудников: банки, ритейл, производство.' },
  { year: '2015', title: 'Мобильное приложение', desc: 'Выпущены нативные приложения для iOS и Android. Пользователи получили полный доступ к задачам с телефона.' },
  { year: '2018', title: 'Реестр отечественного ПО', desc: 'Внесены в реестр Минцифры. Платформа прошла сертификацию для госкорпораций и структур с гостайной.' },
  { year: '2021', title: 'Low-code конструктор', desc: 'Выпуск визуального BPM-конструктора: бизнес-аналитики настраивают процессы без написания кода.' },
  { year: '2024', title: 'ИИ-ассистент', desc: 'Интеграция искусственного интеллекта: автоматическое распределение задач, прогноз сроков, сводки по проектам.' },
];

const values = [
  { icon: <Target size={28}/>, title: 'Результат, а не процесс', desc: 'Каждое внедрение оценивается конкретными метриками: скорость согласований, выполнение задач в срок, снижение рисков.' },
  { icon: <Eye size={28}/>, title: 'Прозрачность', desc: 'Открытые дорожные карты, честные SLA, регулярные отчёты об инцидентах. Никаких скрытых условий.' },
  { icon: <Heart size={28}/>, title: 'Забота о клиенте', desc: 'Выделенный менеджер, русскоязычная техподдержка 24/7 и обучение сотрудников включены в базовый тариф.' },
];

const team = [
  { name: 'Денис Воронов', role: 'Генеральный директор', desc: '18 лет в enterprise-разработке. Ранее — технический директор крупнейшего российского ERP-интегратора.' },
  { name: 'Анна Белова', role: 'Директор по продукту', desc: 'Эксперт в UX и BPM. Автор более 30 кейсов успешной цифровой трансформации производственных компаний.' },
  { name: 'Сергей Климов', role: 'Технический директор', desc: 'Ph.D. в Computer Science. Более 200 успешных интеграций с корпоративными системами: SAP, 1С, Oracle.' },
  { name: 'Елена Смирнова', role: 'Директор по развитию', desc: '12 лет в B2B-продажах технологических решений. Построила сеть из 80+ партнёров по всей России.' },
];

const achievements = [
  { icon: <Award size={32}/>, value: '1 место', label: 'BPM-платформы в рейтинге Gartner Россия 2023' },
  { icon: <Users size={32}/>, value: '350 000+', label: 'Активных пользователей в 45 регионах РФ' },
  { icon: <Globe size={32}/>, value: '1 200+', label: 'Компаний-клиентов от МСБ до федеральных корпораций' },
  { icon: <TrendingUp size={32}/>, value: '×4', label: 'Среднее ускорение согласований после внедрения' },
];

export default function About() {
  useScrollAnimation();
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="section-label">О компании</span>
          <h1 className="page-hero__title">18 лет делаем бизнес<br/>управляемым и прозрачным</h1>
          <p className="page-hero__sub">
            Мы создаём технологии, которые помогают руководителям принимать решения быстрее,
            а командам — работать слаженнее. Без хаоса, без потерянных задач.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="section">
        <div className="container">
          <div className="about-mission fade-in">
            <div className="fade-in-left">
              <span className="section-label">Наша миссия</span>
              <h2 className="section-title">Сделать управление бизнесом простым</h2>
              <p style={{color:'var(--gray-600)', lineHeight:1.8, marginBottom:24}}>
                Мы верим, что каждая компания — от малого бизнеса до крупной корпорации — заслуживает
                инструментов, которые реально работают. Не просто красивых презентаций, а платформ,
                которые внедряются за дни и окупаются за месяцы.
              </p>
              <p style={{color:'var(--gray-600)', lineHeight:1.8}}>
                Наша платформа создана командой, которая сама прошла через внедрение десятков корпоративных
                систем и понимает: сложность — это враг автоматизации. Поэтому мы делаем просто.
              </p>
            </div>
            <div className="mission-values fade-in-right">
              {values.map(v => (
                <div key={v.title} className="mission-value">
                  <div className="mission-value__icon">{v.icon}</div>
                  <div>
                    <h4 className="mission-value__title">{v.title}</h4>
                    <p className="mission-value__desc">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section section-alt">
        <div className="container">
          <div className="text-center fade-in">
            <span className="section-label">История</span>
            <h2 className="section-title">Путь длиной в 18 лет</h2>
          </div>
          <div className="timeline" style={{marginTop:56}}>
            {timeline.map((item, i) => (
              <div key={item.year} className={`timeline-item fade-in${i%2===0?' fade-in-left':' fade-in-right'}`} style={{transitionDelay:`${i*0.1}s`}}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-dot"/>
                <div className="timeline-content card">
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section">
        <div className="container">
          <div className="text-center fade-in">
            <span className="section-label">Команда</span>
            <h2 className="section-title">Люди, которые создают продукт</h2>
          </div>
          <div className="grid-4" style={{marginTop:48}}>
            {team.map((m, i) => (
              <div key={m.name} className="team-card card fade-in" style={{transitionDelay:`${i*0.1}s`}}>
                <div className="team-avatar">{m.name.split(' ').map(n=>n[0]).join('')}</div>
                <h3 className="team-name">{m.name}</h3>
                <span className="badge badge-blue" style={{marginBottom:12}}>{m.role}</span>
                <p className="team-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section achievements-section">
        <div className="container">
          <div className="text-center fade-in" style={{marginBottom:48}}>
            <span className="section-label" style={{color:'rgba(255,255,255,.7)'}}>Достижения</span>
            <h2 className="section-title" style={{color:'#fff'}}>Цифры говорят сами за себя</h2>
          </div>
          <div className="grid-4">
            {achievements.map((a, i) => (
              <div key={a.label} className="achievement-card fade-in" style={{transitionDelay:`${i*0.1}s`}}>
                <div className="achievement-icon">{a.icon}</div>
                <div className="achievement-value">{a.value}</div>
                <div className="achievement-label">{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
