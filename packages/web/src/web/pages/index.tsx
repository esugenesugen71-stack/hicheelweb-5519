import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, CircleHelp, ExternalLink, FlaskConical, GraduationCap, LayoutGrid, Menu, Maximize2, Minimize2, Network, Search, X } from 'lucide-react';
import { CourseDiagram } from '../components/course-diagram';
import { getRecent, kinds, lessonFile, lessonPath, saveRecent, topics } from '../lib/course';
import './course.css';

function matchTopic(topic: typeof topics[number], query: string) {
  const str = `${topic.id} ${topic.num} ${topic.title} ${topic.short} ${topic.desc} ${topic.search}`.toLocaleLowerCase('mn');
  return query.trim().toLocaleLowerCase('mn').split(/\s+/).every(term => str.includes(term));
}

export default function Index() {
  const [path, navigate] = useLocation();
  const [query, setQuery] = useState('');
  const [drawer, setDrawer] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [loaded, setLoaded] = useState('');
  const [recent, setRecent] = useState(getRecent);
  const searchRef = useRef<HTMLInputElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const segments = /^\/lesson\/(\d+)(?:\/([a-z]+))?\/?$/.exec(path);
  const topic = topics.find(t => t.id === Number(segments?.[1]));
  const kind = kinds.find(k => k.id === segments?.[2]) ?? kinds[0];
  const isLesson = !!topic;
  const src = topic ? lessonFile(topic.id, kind.id) : '';
  const prev = topic ? topics[topic.id - 2] : undefined;
  const next = topic ? topics[topic.id] : undefined;
  const visibleTopics = topics.filter(t => matchTopic(t, query));

  useEffect(() => {
    if (!topic) { document.title = 'Сүлжээний лаборатори · Компьютерийн сүлжээ II'; return; }
    saveRecent(topic.id, kind.id);
    setRecent({ topic, kind });
    document.title = `${kind.name} · ${topic.title} | Сүлжээний лаборатори`;
  }, [topic, kind]);
  useEffect(() => {
    setDrawer(false);
    setExpanded(false);
    window.scrollTo(0, 0);
  }, [topic?.id]);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.key === 'Escape') { setDrawer(false); setExpanded(false); }
      if (e.key === '/' && !(e.target instanceof HTMLElement && (e.target.matches('input, textarea, select') || e.target.isContentEditable))) {
        e.preventDefault(); searchRef.current?.focus();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  useEffect(() => {
    async function handleCopy(e: MessageEvent) {
      if (e.source !== iframeRef.current?.contentWindow || e.origin !== 'null' || e.data?.type !== 'lesson:copy' || typeof e.data.text !== 'string' || e.data.text.length > 100000 || typeof e.data.id !== 'number') return;
      let ok = false;
      try { await navigator.clipboard.writeText(e.data.text); ok = true; }
      catch { /* let the lesson try its own fallback */ }
      iframeRef.current?.contentWindow?.postMessage({ type: 'lesson:copy-result', id: e.data.id, ok }, '*');
    }
    window.addEventListener('message', handleCopy);
    return () => window.removeEventListener('message', handleCopy);
  }, []);

  function openCatalog() {
    setQuery('');
    if (path === '/') window.scrollTo({ top: 0, behavior: 'smooth' });
    setDrawer(false);
  }
  function jumpToTopics() { document.getElementById('topics')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  return <div className={`course-shell${isLesson ? ' is-lesson' : ''}${expanded ? ' course-expanded' : ''}`}>
    {drawer && <button className="drawer-backdrop" aria-label="Цэс хаах" onClick={() => setDrawer(false)} />}
    <aside className={`course-sidebar${drawer ? ' drawer-open' : ''}`} aria-label="Хичээлийн цэс">
      <Link className="course-brand" href="/" onClick={openCatalog}>
        <span className="brand-mark"><Network size={22} /></span>
        <span><strong>Сүлжээний<br/>лаборатори</strong><small>КОМПЬЮТЕРИЙН СҮЛЖЭЭ II</small></span>
      </Link>
      <button className="drawer-close icon-button" aria-label="Цэс хаах" onClick={() => setDrawer(false)}><X size={20}/></button>
      <nav className="side-nav">
        <Link className={`side-overview${!isLesson ? ' active' : ''}`} aria-current={!isLesson ? 'page' : undefined} href="/" onClick={openCatalog}><LayoutGrid size={17}/><span>Хичээлийн тойм</span></Link>
        <div className="side-label">СУРГАЛТЫН СЭДВҮҮД <span>08</span></div>
        {topics.map(t => <Link key={t.id} className={`side-topic${topic?.id === t.id ? ' active' : ''}`} aria-current={topic?.id === t.id ? 'page' : undefined} href={lessonPath(t.id)} onClick={() => setDrawer(false)}><span className="side-number">{t.num}</span><span>{t.short}</span>{topic?.id === t.id && <ChevronRight size={13} className="side-chevron"/>}</Link>)}
      </nav>
      <div className="side-foot"><span className="side-foot-icon"><GraduationCap size={19}/></span><span><strong>Сургалтын сан</strong><small>8 сэдэв · 24 материал</small></span></div>
    </aside>
    <main className="course-main">
      <header className="course-top">
        <div className="course-crumbs">
          <button className="menu-toggle icon-button" onClick={() => setDrawer(true)} aria-label="Цэс нээх" aria-expanded={drawer}><Menu size={21}/></button>
          <Link href="/" onClick={openCatalog}>Хичээлүүд</Link><ChevronRight size={14}/><span>{topic ? `Сэдэв ${topic.num}` : 'Тойм'}</span>
        </div>
        <form className="course-search" onSubmit={e => { e.preventDefault(); if (query.trim() && visibleTopics.length === 1) navigate(lessonPath(visibleTopics[0]!.id)); else jumpToTopics(); }}>
          <label htmlFor="lesson-search" className="visually-hidden">Сэдэв хайх</label><Search size={17}/>
          <input id="lesson-search" aria-label="Сэдэв хайх" ref={searchRef} value={query} onChange={e => { setQuery(e.target.value); if (isLesson) navigate('/'); }} placeholder="Сэдэв хайх..." autoComplete="off" />
          {query ? <button className="icon-button clear-search" type="button" aria-label="Хайлтыг арилгах" onClick={() => { setQuery(''); searchRef.current?.focus(); }}><X size={15}/></button> : <kbd>/</kbd>}
        </form>
      </header>
      {topic ? <div className="reader">
        <div className="reader-heading">
          <div>
            <Link className="reader-back" href="/" onClick={openCatalog}><ArrowLeft size={15}/> Бүх сэдэв</Link>
            <h1>{topic.title}</h1>
          </div>
          <div className="reader-controls">
            <a href={src} target="_blank" rel="noopener noreferrer" className="icon-button reader-btn" title="Шинэ цонхонд нээх" aria-label="Шинэ цонхонд нээх"><ExternalLink size={17}/></a>
            <button className="icon-button reader-btn" title={expanded ? 'Дэлгэцийг багасгах' : 'Дэлгэц дүүргэх'} aria-label={expanded ? 'Дэлгэцийг багасгах' : 'Дэлгэц дүүргэх'} onClick={() => setExpanded(!expanded)}>{expanded ? <Minimize2 size={18}/> : <Maximize2 size={18}/>}</button>
          </div>
        </div>
        <div className="reader-bar">
          <nav className="reader-tabs" aria-label="Материалын төрөл">{kinds.map(k => <Link key={k.id} href={lessonPath(topic.id, k.id)} className={kind.id === k.id ? 'active' : ''} aria-current={kind.id === k.id ? 'page' : undefined}><k.icon size={17}/>{k.name}</Link>)}</nav>
          <nav className="reader-pagination" aria-label="Сэдэв солих">
            {prev ? <Link className="icon-button reader-btn" href={lessonPath(prev.id, kind.id)} aria-label="Өмнөх сэдэв" title="Өмнөх сэдэв"><ChevronLeft size={18}/></Link> : <span className="icon-button reader-btn disabled" aria-hidden="true"><ChevronLeft size={18}/></span>}
            <span>{topic.num} / 08</span>
            {next ? <Link className="icon-button reader-btn" href={lessonPath(next.id, kind.id)} aria-label="Дараах сэдэв" title="Дараах сэдэв"><ChevronRight size={18}/></Link> : <span className="icon-button reader-btn disabled" aria-hidden="true"><ChevronRight size={18}/></span>}
          </nav>
        </div>
        <div className="reader-frame">
          {loaded !== src && <output className="frame-loading">Материал ачаалж байна…</output>}
          <iframe key={src} ref={iframeRef} src={src} title={`${topic.title} — ${kind.name}`} onLoad={() => setLoaded(src)} sandbox="allow-scripts allow-downloads" allow="autoplay"/>
        </div>
      </div> : <div className="catalog">
        <section className="course-hero">
          <CourseDiagram/>
          <div className="hero-content">
            <div className="hero-kicker"><span/> ЦАХИМ СУРГАЛТЫН САН</div>
            <h1>Компьютерийн<br/>сүлжээ <span>II</span></h1>
            <p>Сүлжээний төхөөрөмжөөс серверийн тохиргоо хүртэлх<br className="hero-break"/> лекц, семинар, дадлагыг нэг дороос үзээрэй.</p>
            <button className="hero-action" onClick={() => { if (query) setQuery(''); requestAnimationFrame(jumpToTopics); }}>Сэдвүүдийг харах <ArrowDown size={17}/></button>
          </div>
        </section>
        <div className="course-stats">
          <div><span className="stat-icon tone-blue"><LayoutGrid size={19}/></span><p><strong>8</strong><span>Сургалтын сэдэв</span></p></div>
          <div><span className="stat-icon tone-teal"><BookOpen size={19}/></span><p><strong>24</strong><span>Хичээлийн материал</span></p></div>
          <div><span className="stat-icon tone-violet"><FlaskConical size={19}/></span><p><strong>3</strong><span>Материалын төрөл</span></p></div>
        </div>
        {recent && !query.trim() && <Link className="resume-link" href={lessonPath(recent.topic.id, recent.kind.id)}><BookOpen size={17}/><strong>Үргэлжлүүлэх</strong><span>{recent.topic.title} · {recent.kind.name}</span><ArrowRight size={17}/></Link>}
        <section id="topics" className="topic-section" aria-labelledby="topics-title">
          <div className="topic-heading"><div><h2 id="topics-title">{query.trim() ? 'Хайлтын үр дүн' : 'Сургалтын сэдвүүд'}</h2><p>{query.trim() ? `«${query.trim()}» хайлтад тохирох сэдвүүд` : 'Сэдвээ сонгоод лекц, семинар эсвэл дадлагаа нээнэ үү.'}</p></div><span className="topic-count">{visibleTopics.length} сэдэв</span></div>
          {visibleTopics.length ? <div className="topic-grid">{visibleTopics.map(t => <article key={t.id} className="topic-card">
            <Link className="topic-card-main" href={lessonPath(t.id)} aria-label={`${t.title} — лекц`}>
              <div className="card-top"><span className={`topic-icon tone-${t.tone}`}><t.icon size={22}/></span><span className="card-number">СЭДЭВ {t.num}</span></div>
              <h3>{t.title}</h3><p>{t.desc}</p>
            </Link>
            <nav className="card-links" aria-label={`${t.title}: материалын төрөл`}>{kinds.map(k => <Link key={k.id} href={lessonPath(t.id, k.id)}><k.icon size={15}/>{k.name}</Link>)}</nav>
          </article>)}</div> : <div className="empty-state"><CircleHelp size={26}/><strong>Тохирох сэдэв олдсонгүй</strong><p>Өөр түлхүүр үг эсвэл сэдвийн дугаараар хайгаарай.</p><button onClick={() => { setQuery(''); searchRef.current?.focus(); }}>Хайлтыг арилгах</button></div>}
        </section>
        <footer className="course-footer"><Network size={16}/> Сүлжээний лаборатори <span>Компьютерийн сүлжээ II</span></footer>
      </div>}
    </main>
  </div>;
}

