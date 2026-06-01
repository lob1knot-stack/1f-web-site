import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Factory, Landmark, ShoppingCart, Truck, HeartPulse } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Clients.css';

const industries = ['Все отрасли','Банки и финансы','Производство','Государственный сектор','Ритейл','Логистика','Медицина'];

const cases = [
  { company:'Ростелеком', industry:'Банки и финансы', icon:<Building2 size={28}/>, challenge:'Более 15 000 сотрудников работали через разрозненные системы: почта, мессенджеры, файловые серверы.', solution:'Единая платформа для управления задачами, согласования договоров и контроля KPI.', results:['+68% скорость согласований','-40% время на рутину','100% прозрачность'], time:'3 мес.' },
  { company:'X5 Group', industry:'Ритейл', icon:<ShoppingCart size={28}/>, challenge:'Согласование договоров с поставщиками занимало до 14 дней из-за сложной цепочки.', solution:'Автоматизированный BPM-процесс с параллельными маршрутами и Telegram-уведомлениями.', results:['14 дней → 3 дня','1 200+ договоров/мес','Экономия 8 млн ₽/год'], time:'6 нед.' },
  { company:'Газпромнефть', industry:'Производство', icon:<Factory size={28}/>, challenge:'Контроль исполнения поручений в компании с 60 дочерними структурами.', solution:'Платформа постановки и контроля поручений с дашбордом для правления.', results:['98% исполнение','Real-time отчёты','60 юрлиц — 1 система'], time:'4 мес.' },
  { company:'Минтранс РФ', industry:'Государственный сектор', icon:<Landmark size={28}/>, challenge:'Согласование нормативных документов между ведомствами с потерей версий.', solution:'Электронный документооборот с ЭЦП и интеграцией с межведомственными системами.', results:['152-ФЗ соответствие','100% аудит действий','Внедрение — 2 мес.'], time:'2 мес.' },
  { company:'ПЭК', industry:'Логистика', icon:<Truck size={28}/>, challenge:'Обработка претензий вручную при объёме 50 000 отправлений в день.', solution:'Автоматизация обработки претензий с SLA-контролем от регистрации до выплаты.', results:['2 000+ заявок/день','SLA 95%+','NPS +22 пункта'], time:'10 нед.' },
  { company:'МедЭксперт', industry:'Медицина', icon:<HeartPulse size={28}/>, challenge:'Координация 400 врачей и администраторов в 12 клиниках без единого инструмента.', solution:'Управление задачами, расписаниями и согласование закупок на единой платформе.', results:['400 пользователей','12 клиник — 1 система','-30% admin costs'], time:'3 нед.' },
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
          <h1 className="page-hero__title">1 200+ компаний выбрали<br/>Первую Форму</h1>
          <p className="page-hero__sub">Реальные кейсы, реальные цифры. От регионального бизнеса до федеральных корпораций.</p>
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
