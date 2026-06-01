import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2, X, Workflow, FileText, BarChart3,
  Smartphone, Puzzle, Bell, ArrowRight
} from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Product.css';

const features = [
  {
    icon: <Workflow size={32}/>,
    title: 'BPM-процессы',
    desc: 'Визуальный конструктор бизнес-процессов. Создавайте маршруты согласований, автоматические уведомления и триггеры без написания кода.',
    points: ['Drag-and-drop дизайнер процессов', 'Условные ветвления и параллельные маршруты', 'Версионирование и история изменений', 'Готовые шаблоны для типовых процессов'],
  },
  {
    icon: <FileText size={32}/>,
    title: 'Управление документами',
    desc: 'Централизованное хранилище документов с полным циклом согласования, электронной подписью и контролем версий.',
    points: ['Многоуровневые маршруты согласования', 'Интеграция с КЭП и ЭЦП', 'Полнотекстовый поиск по архиву', 'Шаблоны договоров и приказов'],
  },
  {
    icon: <BarChart3 size={32}/>,
    title: 'Аналитика и отчёты',
    desc: 'Готовые дашборды для руководителей. Контролируйте KPI, загрузку команды и сроки выполнения в реальном времени.',
    points: ['Настраиваемые дашборды', 'Экспорт в Excel / PDF', 'Прогнозная аналитика на основе ИИ', 'Уведомления при отклонении от нормы'],
  },
  {
    icon: <Smartphone size={32}/>,
    title: 'Мобильное приложение',
    desc: 'Полный функционал платформы в кармане. Согласуйте документы, ставьте задачи и получайте уведомления с любого устройства.',
    points: ['iOS и Android', 'Push-уведомления в реальном времени', 'Работа в офлайн-режиме', 'Биометрическая аутентификация'],
  },
  {
    icon: <Puzzle size={32}/>,
    title: 'Интеграции',
    desc: 'Готовые коннекторы к популярным системам. Подключайтесь к 1С, SAP, CRM и любому внешнему сервису через REST API.',
    points: ['1С:Предприятие (все конфигурации)', 'SAP ERP и SAP HR', 'Bitrix24, amoCRM', 'Telegram-бот для уведомлений'],
  },
  {
    icon: <Bell size={32}/>,
    title: 'Уведомления и коммуникации',
    desc: 'Система умных уведомлений держит всю команду в курсе без информационного шума и лишних совещаний.',
    points: ['Email, SMS, Telegram, Push', 'Встроенный чат по задачам', 'Упоминания @коллег', 'Дайджест за день / неделю'],
  },
];

const plans = [
  {
    name: 'Старт',
    price: '1 990',
    period: '/мес · до 25 пользователей',
    badge: null,
    features: [
      'Управление задачами',
      'До 5 бизнес-процессов',
      'Мобильное приложение',
      'Хранилище 10 ГБ',
      'Email-поддержка',
      { text: 'BPM-конструктор', disabled: true },
      { text: 'ИИ-ассистент', disabled: true },
      { text: 'Интеграции', disabled: true },
    ],
    cta: 'Попробовать бесплатно',
  },
  {
    name: 'Бизнес',
    price: '5 900',
    period: '/мес · до 100 пользователей',
    badge: 'Популярный',
    features: [
      'Все функции тарифа Старт',
      'BPM-конструктор (без ограничений)',
      'Документооборот с ЭЦП',
      'Аналитика и дашборды',
      'Хранилище 100 ГБ',
      'Готовые интеграции (1С, CRM)',
      'Поддержка 8×5 · время ответа 4 ч',
      { text: 'ИИ-ассистент', disabled: true },
    ],
    cta: 'Начать с Бизнес',
  },
  {
    name: 'Корпоративный',
    price: 'По запросу',
    period: '· от 100 пользователей',
    badge: null,
    features: [
      'Все функции тарифа Бизнес',
      'ИИ-ассистент и прогнозная аналитика',
      'Неограниченное хранилище',
      'SLA 99,9% · поддержка 24/7',
      'Выделенный менеджер',
      'Кастомные интеграции',
      'On-premise / частное облако',
      'Обучение и сертификация',
    ],
    cta: 'Обсудить условия',
  },
];

export default function Product() {
  useScrollAnimation();
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="section-label">Продукт</span>
          <h1 className="page-hero__title">Возможности платформы<br/>Первая Форма</h1>
          <p className="page-hero__sub">
            Комплексное решение для автоматизации задач и бизнес-процессов — от малого бизнеса
            до крупных корпораций. Всё в одном окне.
          </p>
          <div style={{display:'flex',gap:16,marginTop:32,flexWrap:'wrap'}}>
            <Link to="/contact" className="btn btn-orange">Запросить демо <ArrowRight size={18}/></Link>
            <a href="#pricing" className="btn" style={{background:'rgba(255,255,255,.12)',color:'#fff',border:'2px solid rgba(255,255,255,.3)'}}>Тарифы</a>
          </div>
        </div>
      </section>

      {/* FEATURES TABS */}
      <section className="section">
        <div className="container">
          <div className="text-center fade-in">
            <span className="section-label">Функционал</span>
            <h2 className="section-title">Шесть ключевых модулей</h2>
            <p className="section-sub">Каждый модуль работает самостоятельно или как часть единой экосистемы.</p>
          </div>
          <div className="features-tabs" style={{marginTop:56}}>
            <div className="features-tab-list fade-in-left">
              {features.map((f,i) => (
                <button
                  key={f.title}
                  className={`features-tab-btn${activeFeature===i?' active':''}`}
                  onClick={()=>setActiveFeature(i)}
                >
                  <span className="features-tab-icon">{f.icon}</span>
                  <span>{f.title}</span>
                </button>
              ))}
            </div>
            <div className="features-tab-panel card fade-in-right">
              <div className="panel-icon">{features[activeFeature].icon}</div>
              <h3 className="panel-title">{features[activeFeature].title}</h3>
              <p className="panel-desc">{features[activeFeature].desc}</p>
              <ul className="panel-points">
                {features[activeFeature].points.map(p => (
                  <li key={p}><CheckCircle2 size={16}/> {p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MOCKUP SHOWCASE */}
      <section className="section section-alt">
        <div className="container">
          <div className="product-showcase">
            <div className="fade-in-left">
              <span className="section-label">Интерфейс</span>
              <h2 className="section-title">Удобно с первого дня</h2>
              <p style={{color:'var(--gray-600)',lineHeight:1.75,marginBottom:24}}>
                Мы потратили годы на шлифовку UX, чтобы ваши сотрудники начали работать в системе
                без многочасовых тренингов. Чистый интерфейс, интуитивная навигация, быстрый поиск.
              </p>
              <ul className="showcase-points">
                {['Среднее время онбординга — 20 минут','NPS пользователей — 74','Доступность 99.9% по SLA','Тёмная и светлая тема'].map(p=>(
                  <li key={p}><CheckCircle2 size={16} color="var(--blue)"/> {p}</li>
                ))}
              </ul>
            </div>
            <div className="product-screen fade-in-right">
              <div className="screen-header">
                <div className="screen-dots"><span/><span/><span/></div>
                <span>Дашборд — Обзор проектов</span>
              </div>
              <div className="screen-body">
                <div className="screen-kpi-row">
                  {[{l:'Задач в работе',v:'42'},{l:'Выполнено сегодня',v:'18'},{l:'Просрочено',v:'3'},{l:'На согласовании',v:'11'}].map(k=>(
                    <div key={k.l} className="screen-kpi">
                      <div className="screen-kpi-val">{k.v}</div>
                      <div className="screen-kpi-label">{k.l}</div>
                    </div>
                  ))}
                </div>
                <div className="screen-chart-placeholder">
                  <div className="chart-bars">
                    {[60,80,45,90,70,55,88].map((h,i)=>(
                      <div key={i} className="chart-bar" style={{height:`${h}%`}}/>
                    ))}
                  </div>
                  <div className="chart-label">Динамика задач за неделю</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section" id="pricing">
        <div className="container">
          <div className="text-center fade-in">
            <span className="section-label">Тарифы</span>
            <h2 className="section-title">Прозрачные цены без скрытых платежей</h2>
            <p className="section-sub">Выберите тариф или запросите индивидуальное предложение для вашего бизнеса.</p>
          </div>
          <div className="pricing-grid" style={{marginTop:56}}>
            {plans.map((plan,i)=>(
              <div key={plan.name} className={`pricing-card fade-in${plan.badge?' pricing-card--featured':''}`} style={{transitionDelay:`${i*0.12}s`}}>
                {plan.badge && <span className="pricing-badge">{plan.badge}</span>}
                <div className="pricing-name">{plan.name}</div>
                <div className="pricing-price">
                  {plan.price !== 'По запросу' ? <><span className="pricing-amount">{plan.price}</span> ₽</> : <span className="pricing-amount" style={{fontSize:28}}>По запросу</span>}
                </div>
                <div className="pricing-period">{plan.period}</div>
                <ul className="pricing-features">
                  {plan.features.map((f,j)=>{
                    const isObj = typeof f === 'object';
                    return (
                      <li key={j} className={isObj && f.disabled ? 'disabled' : ''}>
                        {isObj && f.disabled ? <X size={15}/> : <CheckCircle2 size={15}/>}
                        {isObj ? f.text : f}
                      </li>
                    );
                  })}
                </ul>
                <Link to="/contact" className={`btn${plan.badge?' btn-orange':' btn-outline'}`} style={{width:'100%',justifyContent:'center'}}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
