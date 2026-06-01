import React, { useState } from 'react';
import { Clock, Tag, ArrowRight, Search } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Blog.css';

const posts = [
  { id:1, category:'BPM', title:'Как BPM-система сокращает время согласования документов в 4 раза', excerpt:'Разбираем на реальном кейсе X5 Group, как автоматизация маршрутов согласования позволила обработать 1 200 договоров в месяц без ручных задержек.', time:'8 мин', date:'15 мая 2024', featured:true },
  { id:2, category:'Импортозамещение', title:'ТОП-5 российских альтернатив зарубежным BPM-платформам в 2024', excerpt:'Анализ рынка: что выбрать вместо IBM BPM, Pega и Nintex. Сравниваем функциональность, цены и условия для госструктур.', time:'12 мин', date:'8 мая 2024', featured:false },
  { id:3, category:'Кейсы', title:'Цифровая трансформация производства: опыт «Газпромнефти»', excerpt:'Как крупнейшая нефтяная компания России перешла на единую платформу управления поручениями для 60 дочерних структур.', time:'6 мин', date:'2 мая 2024', featured:false },
  { id:4, category:'Продукт', title:'Новые возможности Первой Формы: ИИ-ассистент и прогнозная аналитика', excerpt:'В релизе версии 7.5 появились инструменты искусственного интеллекта: автоматическое распределение задач и прогноз сроков.', time:'5 мин', date:'25 апреля 2024', featured:false },
  { id:5, category:'Аналитика', title:'KPI для оценки эффективности внедрения BPM: что и как измерять', excerpt:'Методология оценки ROI от автоматизации процессов. Какие метрики реально важны для C-level, а какие — просто красивые цифры.', time:'10 мин', date:'18 апреля 2024', featured:false },
  { id:6, category:'Безопасность', title:'152-ФЗ и корпоративные системы: как выполнить требования без потери удобства', excerpt:'Практическое руководство: как настроить роли, права доступа и аудит в BPM-системе для соответствия требованиям регулятора.', time:'9 мин', date:'10 апреля 2024', featured:false },
];

const categories = ['Все', 'BPM', 'Кейсы', 'Продукт', 'Аналитика', 'Импортозамещение', 'Безопасность'];

export default function Blog() {
  useScrollAnimation();
  const [cat, setCat] = useState('Все');
  const [search, setSearch] = useState('');
  const filtered = posts.filter(p =>
    (cat === 'Все' || p.category === cat) &&
    (search === '' || p.title.toLowerCase().includes(search.toLowerCase()))
  );
  const featured = filtered.find(p => p.featured);
  const rest = filtered.filter(p => !p.featured);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="section-label">Блог</span>
          <h1 className="page-hero__title">Экспертиза и кейсы<br/>в области BPM</h1>
          <p className="page-hero__sub">Практические статьи об автоматизации процессов, цифровой трансформации и управлении командами.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Search + Filter */}
          <div className="blog-controls fade-in">
            <div className="blog-search">
              <Search size={18}/>
              <input
                type="text" placeholder="Поиск по статьям..."
                value={search} onChange={e=>setSearch(e.target.value)}
              />
            </div>
            <div className="industry-filter">
              {categories.map(c => (
                <button key={c} className={`filter-btn${cat===c?' active':''}`} onClick={()=>setCat(c)}>{c}</button>
              ))}
            </div>
          </div>

          {/* Featured */}
          {featured && (
            <div className="blog-featured card fade-in" style={{marginTop:48}}>
              <div className="blog-featured__content">
                <span className="badge badge-orange" style={{marginBottom:16}}><Tag size={12}/> {featured.category}</span>
                <span className="badge badge-blue" style={{marginBottom:16,marginLeft:8}}>Главная статья</span>
                <h2 className="blog-featured__title">{featured.title}</h2>
                <p className="blog-featured__excerpt">{featured.excerpt}</p>
                <div className="blog-meta">
                  <span><Clock size={14}/> {featured.time} чтения</span>
                  <span>{featured.date}</span>
                </div>
                <button className="btn btn-primary" style={{marginTop:24}}>Читать статью <ArrowRight size={16}/></button>
              </div>
              <div className="blog-featured__visual">
                <div className="blog-img-placeholder">
                  <div className="blog-img-text">BPM</div>
                </div>
              </div>
            </div>
          )}

          {/* Grid */}
          <div className="blog-grid" style={{marginTop:40}}>
            {rest.map((p,i) => (
              <article key={p.id} className="blog-card card fade-in" style={{transitionDelay:`${i*0.1}s`}}>
                <div className="blog-card__img">
                  <span className="blog-card__cat">{p.category}</span>
                </div>
                <div className="blog-card__body">
                  <h3 className="blog-card__title">{p.title}</h3>
                  <p className="blog-card__excerpt">{p.excerpt}</p>
                  <div className="blog-meta" style={{marginTop:16}}>
                    <span><Clock size={13}/> {p.time}</span>
                    <span>{p.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="blog-empty fade-in">По вашему запросу ничего не найдено. Попробуйте другую категорию.</div>
          )}
        </div>
      </section>
    </>
  );
}
