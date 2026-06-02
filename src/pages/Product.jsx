import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2, ArrowRight, Settings2, Cpu, MonitorSmartphone,
  Bot, Users, BadgeCheck, HandCoins
} from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Product.css';

const features = [
  {
    icon: <Settings2 size={32}/>,
    title: 'Административная панель с конструктором процессов',
    desc: 'Настраивайте маршруты, формы, роли и правила работы без долгой разработки.',
    points: ['Конструктор процессов', 'Настройка прав и ролей', 'Формы и справочники', 'Контроль изменений'],
  },
  {
    icon: <Cpu size={32}/>,
    title: 'Ядро системы',
    desc: 'Исполняет заложенную логику, связывает процессы, данные и интеграции в единую управляемую систему.',
    points: ['Исполнение бизнес-правил', 'Маршрутизация задач', 'Интеграции с внешними системами', 'Надёжная обработка данных'],
  },
  {
    icon: <MonitorSmartphone size={32}/>,
    title: 'Пользовательский интерфейс',
    desc: 'Рабочее место сотрудников для задач, документов, коммуникаций и принятия решений.',
    points: ['Единое окно для работы', 'Быстрый доступ к задачам', 'Документы и статусы под рукой', 'Адаптация под роли сотрудников'],
  },
  {
    icon: <Bot size={32}/>,
    title: 'ИИ-агенты для экономии на рутинных действиях',
    desc: 'Автоматизируют повторяющиеся операции, помогают обрабатывать документы и ускоряют повседневные сценарии.',
    points: ['Снижение ручной работы', 'Помощь в обработке данных', 'Автоматические подсказки', 'Быстрая подготовка типовых действий'],
  },
];

const productSections = [
  {
    label: 'Клиенты',
    title: 'CRM',
    desc: 'Управляйте контрагентами, сделками, мероприятиями, ресурсами менеджеров, аналитикой и клиентским сервисом в одном решении',
    points: [
      'Управление маркетинговыми активностями',
      'Управление контрагентами и сделками',
      'Омниканальные коммуникации',
      'Договоры и финансовые процессы',
    ],
    icon: <Users size={28}/>,
  },
  {
    label: 'Команда',
    title: 'HRM-система',
    desc: 'Единая система для управления сотрудниками, кадровыми документами, отпусками, командировками, подбором персонала и согласованием HR-процессов.',
    points: [
      'Единое информационное пространство для сотрудников',
      'Внутрикорпоративные коммуникации',
      'Обучение сотрудников',
      'КЭДО и подписание ЭП',
    ],
    icon: <BadgeCheck size={28}/>,
  },
  {
    label: 'Поставщики',
    title: 'SRM-система',
    desc: 'Инструмент для централизованного управления поставщиками, закупками и договорными отношениями.',
    points: [
      'Сбор и систематизация потребностей',
      'Автоматизация работы с поставщиками',
      'Личный кабинет поставщика',
      'Ведение документооборота',
    ],
    icon: <HandCoins size={28}/>,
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
          <img src={`${process.env.PUBLIC_URL}/logo2/1f_icon_color.png`} alt="" className="page-hero__logo" />
          <div style={{display:'flex',gap:16,marginTop:32,flexWrap:'wrap'}}>
            <Link to="/contact" className="btn btn-orange">Запросить демо <ArrowRight size={18}/></Link>
            <a href="#solutions" className="btn" style={{background:'rgba(255,255,255,.12)',color:'#fff',border:'2px solid rgba(255,255,255,.3)'}}>Решения</a>
          </div>
        </div>
      </section>

      {/* FEATURES TABS */}
      <section className="section">
        <div className="container">
          <div className="text-center fade-in">
            <span className="section-label">Функционал</span>
            <h2 className="section-title">Состав продукта</h2>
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

      {/* BUSINESS SECTIONS */}
      <section className="section section-alt" id="solutions">
        <div className="container">
          <div className="text-center fade-in">
            <span className="section-label">Решения</span>
            <h2 className="section-title">Разделы для ключевых процессов</h2>
          </div>
          <div className="product-sections">
            {productSections.map((section, i) => (
              <article key={section.title} className="product-section-row fade-in" style={{transitionDelay:`${i*0.08}s`}}>
                <div className="product-section-row__label">{section.label}</div>
                <div className="product-section-row__title">
                  <span className="product-section-row__icon">{section.icon}</span>
                  <h3>{section.title}</h3>
                </div>
                <p className="product-section-row__desc">{section.desc}</p>
                <ol className="product-section-row__points">
                  {section.points.map(point => <li key={point}>{point}</li>)}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MOCKUP SHOWCASE */}
      <section className="section">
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
    </>
  );
}
