import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Contact.css';

const offices = [
  { city:'Москва (Главный офис)', addr:'ул. Льва Толстого, 16, БЦ «Толстой Сквер»', phone:'+7 (495) 123-45-67', email:'moscow@1forma.ru' },
  { city:'Санкт-Петербург', addr:'Невский проспект, 114, БЦ «Regent Hall»', phone:'+7 (812) 456-78-90', email:'spb@1forma.ru' },
  { city:'Екатеринбург', addr:'ул. Малышева, 51, БЦ «Президент»', phone:'+7 (343) 789-01-23', email:'ekb@1forma.ru' },
];

const interests = ['Управление задачами','BPM-процессы','Документооборот','Аналитика','Интеграции','Импортозамещение'];

export default function Contact() {
  useScrollAnimation();
  const [form, setForm] = useState({ name:'', company:'', phone:'', email:'', interest:'', message:'' });
  const [sent, setSent] = useState(false);

  const handle = e => setForm(f => ({...f, [e.target.name]: e.target.value}));
  const submit = e => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="section-label">Контакты</span>
          <h1 className="page-hero__title">Свяжитесь с нами</h1>
          <p className="page-hero__sub">Ответим в течение 2 часов в рабочее время. Покажем демонстрацию платформы на ваших задачах.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          {/* FORM */}
          <div className="fade-in-left">
            <h2 className="section-title" style={{fontSize:26,marginBottom:8}}>Запрос демонстрации</h2>
            <p style={{color:'var(--gray-600)',marginBottom:32}}>Заполните форму — менеджер перезвонит и подберёт удобное время.</p>

            {sent ? (
              <div className="contact-success fade-in">
                <CheckCircle2 size={48} color="var(--blue)"/>
                <h3>Заявка принята!</h3>
                <p>Наш менеджер свяжется с вами в ближайшее время. Среднее время ответа — 1,5 часа.</p>
                <button className="btn btn-outline" onClick={()=>setSent(false)}>Отправить ещё</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Ваше имя *</label>
                    <input name="name" value={form.name} onChange={handle} required placeholder="Иван Иванов"/>
                  </div>
                  <div className="form-group">
                    <label>Компания *</label>
                    <input name="company" value={form.company} onChange={handle} required placeholder="ООО «Ваша компания»"/>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Телефон *</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handle} required placeholder="+7 (___) ___-__-__"/>
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handle} required placeholder="ivan@company.ru"/>
                  </div>
                </div>
                <div className="form-group">
                  <label>Интересующее направление</label>
                  <div className="interest-chips">
                    {interests.map(int => (
                      <button
                        type="button" key={int}
                        className={`interest-chip${form.interest===int?' active':''}`}
                        onClick={()=>setForm(f=>({...f,interest:int}))}
                      >{int}</button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Сообщение</label>
                  <textarea name="message" value={form.message} onChange={handle} rows={4} placeholder="Расскажите о вашей задаче — количество пользователей, текущие инструменты, ключевые процессы..."/>
                </div>
                <button type="submit" className="btn btn-primary" style={{width:'100%',justifyContent:'center',padding:'14px'}}>
                  <Send size={18}/> Отправить заявку
                </button>
                <p className="form-note">Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных</p>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="contact-sidebar fade-in-right">
            <div className="contact-info-card card">
              <h3 className="contact-info-title">Время работы</h3>
              <div className="contact-info-item"><Clock size={18}/><div><strong>Пн–Пт:</strong> 9:00 – 19:00 МСК<br/><strong>Сб–Вс:</strong> техподдержка 24/7</div></div>
              <div className="contact-info-item"><Phone size={18}/><div><a href="tel:88001234567">8 800 123-45-67</a><br/><span style={{fontSize:12,color:'var(--gray-400)'}}>Бесплатно по России</span></div></div>
              <div className="contact-info-item"><Mail size={18}/><div><a href="mailto:info@1forma.ru">info@1forma.ru</a></div></div>
            </div>

            {offices.map(o => (
              <div key={o.city} className="office-card card">
                <h4 className="office-city"><MapPin size={16}/> {o.city}</h4>
                <p className="office-addr">{o.addr}</p>
                <a href={`tel:${o.phone}`} className="office-phone">{o.phone}</a>
                <a href={`mailto:${o.email}`} className="office-email">{o.email}</a>
              </div>
            ))}

            {/* Fake map */}
            <div className="fake-map card">
              <div className="fake-map__inner">
                <div className="map-grid">
                  {[...Array(12)].map((_,i)=><div key={i} className="map-cell"/>)}
                </div>
                <div className="map-pin"><MapPin size={28} color="var(--orange)"/><span>Офис в Москве</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REQUISITES */}
      <section className="section section-alt">
        <div className="container">
          <div className="text-center fade-in" style={{marginBottom:32}}>
            <span className="section-label">Реквизиты</span>
            <h2 className="section-title" style={{fontSize:26}}>Юридическая информация</h2>
          </div>
          <div className="requisites-grid fade-in">
            {[
              ['Полное наименование','ООО «Первая Форма»'],
              ['ИНН','7704123456'],
              ['КПП','770401001'],
              ['ОГРН','1077746123456'],
              ['Юридический адрес','125009, г. Москва, ул. Льва Толстого, д. 16'],
              ['Р/с','40702810938000012345'],
              ['Банк','ПАО Сбербанк г. Москва'],
              ['БИК','044525225'],
            ].map(([k,v])=>(
              <div key={k} className="requisite-item">
                <span className="requisite-key">{k}</span>
                <span className="requisite-val">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
