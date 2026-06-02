import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Factory, Landmark, ShoppingCart, Truck, HeartPulse } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Clients.css';

const industries = ['Все отрасли','Банки и финансы','Производство','Государственный сектор','Ритейл','Логистика','Медицина'];

const cases = [
  { company:'Финансовые организации', industry:'Банки и финансы', icon:<Building2 size={28}/>, challenge:'Согласования, заявки и внутренние поручения распределены между почтой, таблицами и отдельными системами.', solution:'Единое рабочее пространство для задач, документов, маршрутов согласования и управленческой аналитики.', results:['Контроль сроков','Прозрачные маршруты','Единая история'], time:'от 6 нед.' },
  { company:'Розничные сети', industry:'Ритейл', icon:<ShoppingCart size={28}/>, challenge:'Большой поток договоров, заявок от точек продаж и коммуникаций с поставщиками сложно контролировать вручную.', solution:'Автоматизация заявок, договорных процессов, уведомлений и контроля исполнения по подразделениям.', results:['Быстрее согласования','Меньше ручной работы','Контроль SLA'], time:'от 4 нед.' },
  { company:'Производственные компании', industry:'Производство', icon:<Factory size={28}/>, challenge:'Поручения, регламенты, закупки и заявки от цехов требуют единого контроля между подразделениями.', solution:'Настраиваемые процессы для исполнения поручений, документооборота, закупок и отчётности.', results:['Единый контур','Статусы в реальном времени','Контроль исполнения'], time:'от 2 мес.' },
  { company:'Государственные и муниципальные организации', industry:'Государственный сектор', icon:<Landmark size={28}/>, challenge:'Документы проходят через несколько уровней согласования, а версии и ответственность важно фиксировать без потерь.', solution:'Электронные маршруты согласования, контроль версий, права доступа и журнал действий пользователей.', results:['Аудит действий','Версионность','Регламентные сроки'], time:'от 2 мес.' },
  { company:'Логистические операторы', industry:'Логистика', icon:<Truck size={28}/>, challenge:'Заявки, претензии, документы и статусы перевозок требуют быстрого обмена между командами.', solution:'Автоматизация обработки обращений, задач, уведомлений и контроля сроков по каждому этапу.', results:['Быстрая обработка','Снижение потерь','Прозрачные статусы'], time:'от 6 нед.' },
  { company:'Медицинские и сервисные сети', industry:'Медицина', icon:<HeartPulse size={28}/>, challenge:'Филиалам и центральному офису нужно согласованно управлять задачами, закупками и внутренними регламентами.', solution:'Единая система для задач, заявок, согласований, коммуникаций и контроля операционной работы.', results:['Единые правила','Контроль филиалов','Быстрые решения'], time:'от 4 нед.' },
];

export default function Clients() {
  useScrollAnimation();
  const [filter, setFilter] = useState('Все отрасли');
  const filtered = filter === 'Все отрасли' ? cases : cases.filter(c => c.industry === filter);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="section-label">Клиенты</span>
          <h1 className="page-hero__title">Решения для разных<br/>типов организаций</h1>
          <p className="page-hero__sub">Платформа адаптируется под отрасль, структуру команды и внутренние процессы компании.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="industry-filter fade-in">
            {industries.map(ind => (
              <button key={ind} className={`filter-btn${filter===ind?' active':''}`} onClick={()=>setFilter(ind)}>{ind}</button>
            ))}
          </div>
          <div className="cases-grid" style={{marginTop:48}}>
            {filtered.map((c,i) => (
              <div key={c.company} className="case-card card fade-in" style={{transitionDelay:`${i*0.1}s`}}>
                <div className="case-card__header">
                  <div className="case-icon">{c.icon}</div>
                  <div>
                    <h3 className="case-company">{c.company}</h3>
                    <span className="badge badge-blue">{c.industry}</span>
                  </div>
                  <div className="case-time"><span>Внедрение</span><strong>{c.time}</strong></div>
                </div>
                <div className="case-block"><span className="case-block__label">Проблема</span><p>{c.challenge}</p></div>
                <div className="case-block"><span className="case-block__label">Решение</span><p>{c.solution}</p></div>
                <div className="case-results">
                  {c.results.map(r => <div key={r} className="case-result-item">{r}</div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container text-center fade-in">
          <span className="section-label">Ваш кейс</span>
          <h2 className="section-title">Хотите такой же результат?</h2>
          <p className="section-sub" style={{margin:'16px auto 32px'}}>Расскажите о задаче — подберём решение и покажем на вашем примере.</p>
          <Link to="/contact" className="btn btn-primary">Обсудить проект <ArrowRight size={18}/></Link>
        </div>
      </section>
    </>
  );
}
