"use client";
import { useEffect, useState } from "react";

/* ====== BURANI DOLDURUN ====== */
const INSTAGRAM = "secretsanta.adnsu"; // @ olmadan, məsələn: screm.santa
const TASKILATCI = "[instaqra admin]"; // məsələn: "Bakı Dövlət Universiteti tələbələri"
const TARIXLER = {
  qeydiyyat: "[ELAN OLUNACAQ]",
  puskatma: "[ELAN OLUNACAQ]",
  teqdimat: "[ELAN OLUNACAQ]",
};
const DATE_MEKAN = "[ELAN OLUNACAQ]";
const DATE_QIYMET = "50 AZN";
const ODENIS = "[ELAN OLUNACAQ]"; // məsələn: kartdan karta
/* ============================= */

const IG_DM = `https://ig.me/m/${INSTAGRAM}`;
const IG_PAGE = `https://instagram.com/${INSTAGRAM}`;

const steps = [
  "Instagramda bizə DM yazın və paketinizi seçin.",
  "Ödənişi edin, iştirakınız təsdiqlənsin.",
  "Qeydiyyat bağlanandan sonra sistem püşkatma aparır.",
  "Hədiyyə alacağınız tələbənin adını DM ilə öyrənin.",
  "Hədiyyəni təqdimat günü təyin olunan məkanda təhvil verin.",
];

const themes = [
  ["klassik", "Klassik Milad"],
  ["gece", "Qarlı gecə"],
  ["meshe", "Şam meşəsi"],
  ["romantik", "Romantik"],
];

const lights = [[128,72,"#ffd76a"],[172,98,"#ff5a5a"],[135,118,"#fffaf2"],[112,168,"#ff5a5a"],[152,176,"#ffd76a"],[192,164,"#fffaf2"],[88,232,"#ffd76a"],[128,240,"#fffaf2"],[172,226,"#ff5a5a"],[212,246,"#ffd76a"],[100,272,"#ff5a5a"],[150,266,"#ffd76a"],[196,274,"#fffaf2"]];

function Tree() {
  return (
    <svg className="tree" viewBox="0 0 300 400" role="img" aria-label="Bəzədilmiş Yeni il küknarı">
      <defs>
        <radialGradient id="glow"><stop offset="0" stopColor="#ffd76a" stopOpacity=".9" /><stop offset="1" stopColor="#ffd76a" stopOpacity="0" /></radialGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a7a55" /><stop offset="1" stopColor="#134230" /></linearGradient>
      </defs>
      <circle cx="150" cy="38" r="46" fill="url(#glow)" className="halo" />
      <rect x="133" y="285" width="34" height="42" fill="#5a3a22" />
      <polygon points="150,150 44,290 256,290" fill="url(#leaf)" />
      <polygon points="150,92 66,210 234,210" fill="url(#leaf)" />
      <polygon points="150,44 88,134 212,134" fill="url(#leaf)" />
      <path d="M96 128 Q150 150 204 128 M72 205 Q150 232 228 205 M54 284 Q150 316 246 284" stroke="#d4af5f" strokeWidth="3" fill="none" />
      <polygon points="150,12 156,30 175,30 160,41 166,59 150,48 134,59 140,41 125,30 144,30" fill="#ffd76a" />
      {lights.map(([x, y, c], i) => (
        <circle key={i} className="bulb" cx={x} cy={y} r="6" fill={c} style={{ animationDelay: `${(i % 5) * -0.6}s` }} />
      ))}
      <rect x="62" y="332" width="64" height="52" fill="#8b1a1a" /><rect x="90" y="332" width="8" height="52" fill="#d4af5f" /><rect x="62" y="354" width="64" height="8" fill="#d4af5f" />
      <rect x="176" y="346" width="58" height="38" fill="#d4af5f" /><rect x="201" y="346" width="8" height="38" fill="#8b1a1a" /><rect x="176" y="361" width="58" height="8" fill="#8b1a1a" />
      <rect x="128" y="352" width="42" height="32" fill="#fffaf2" /><rect x="145" y="352" width="8" height="32" fill="#8b1a1a" />
    </svg>
  );
}

export default function Home() {
  const [theme, setTheme] = useState("klassik");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("screm-theme");
      if (saved && themes.some(([k]) => k === saved)) setTheme(saved);
    } catch (e) {}
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
    try { localStorage.setItem("screm-theme", theme); } catch (e) {}
  }, [theme]);

  return (
    <main>
      <div className="snow" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, i) => {
          const s = 4 + (i % 4) * 2;
          return <span key={i} style={{ left: `${(i * 2.7) % 100}%`, width: s, height: s, opacity: 0.4 + (i % 4) * 0.15, animationDelay: `${(i % 10) * -1.5}s`, animationDuration: `${8 + (i % 6) * 2}s` }} />;
        })}
      </div>

      <header className="nav">
        <a href="#top" className="logo">ScremSanta</a>
        <nav>
          <a href="#haqqinda">Haqqında</a>
          <a href="#paketler">Paketlər</a>
          <a href="#etibar">Güvən</a>
          <div className="theme-switch" role="group" aria-label="Tema seç">
            {themes.map(([key, label]) => (
              <button key={key} type="button" className={`t-${key}`} title={label} aria-label={label} aria-pressed={theme === key} onClick={() => setTheme(key)} />
            ))}
          </div>
          <a href="#qeydiyyat" className="btn small">Qeydiyyat</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="hero-text">
          <h1>Kimə hədiyyə alacağını yalnız sən bilirsən.</h1>
          <p>Universitet tələbələri üçün anonim Yeni il hədiyyə püşkatması. Instagramda yaz, adın düşən tələbəyə hədiyyə al, təqdimat günü sürpriz et.</p>
          <a href="#qeydiyyat" className="btn">İştirak et</a>
        </div>
        <Tree />
      </section>

      <div className="garland" aria-hidden="true" />

      <section id="haqqinda" className="wrap">
        <h2>ScremSanta nədir?</h2>
        <p className="lead">ScremSanta tələbələri bir-birinə hədiyyə vasitəsilə yaxınlaşdırır. Sistem iştirakçıları avtomatik cütləşdirir: heç kim özünə düşmür, hər kəs bir nəfərə hədiyyə alır və bir nəfərdən hədiyyə alır.</p>
        <p className="lead">İstəsən tək qatıl, istəsən sevgilinlə. Cütlüklər üçün ayrıca Date paketi var.</p>
        <h3 style={{ marginTop: "1.6em" }}>Necə işləyir?</h3>
        <ol className="steps">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </section>

      <section id="paketler" className="wrap">
        <h2>Paketlər</h2>
        <div className="packs">
          <article className="pack">
            <h3>Standart</h3>
            <p className="price">5 AZN</p>
            <ul>
              <li>Avtomatik püşkatmada iştirak</li>
              <li>Hədiyyə alacağınız şəxsi görürsünüz</li>
              <li>Sizə kimin hədiyyə aldığı gizli qalır</li>
            </ul>
          </article>
          <article className="pack premium">
            <h3>Premium</h3>
            <p className="price">10 AZN</p>
            <ul>
              <li>Standart paketin hamısı</li>
              <li>Hədiyyə alacağınızın cinsini seçirsiniz</li>
              <li>Sizə kimin hədiyyə aldığını da görürsünüz</li>
            </ul>
          </article>
          <article className="pack couple">
            <span className="badge">Cütlüklər üçün</span>
            <h3>Date paketi</h3>
            <p className="price">{DATE_QIYMET} <small>/ cütlük</small></p>
            <ul>
              <li>İki nəfər birlikdə qeydiyyatdan keçir</li>
              <li>Cütlük üçün ayrıca məkan rezerv olunur</li>
              <li>Hədiyyələr bu date məkanında bir-birinə təqdim edilir</li>
              <li>Məkan: {DATE_MEKAN}</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="etibar" className="wrap">
        <h2>Niyə bizə güvənə bilərsiniz?</h2>
        <div className="trust">
          <div className="card"><h3>Kimik?</h3><p>Təşkilatçı: {TASKILATCI}. Hər sualınıza Instagram DM-də cavab veririk: <a href={IG_PAGE} target="_blank" rel="noopener noreferrer"><strong>@{INSTAGRAM}</strong></a>.</p></div>
          <div className="card"><h3>Ödəniş necə olur?</h3><p>Ödəniş üsulu: {ODENIS}. Ödənişdən sonra iştirakınız DM ilə təsdiqlənir.</p></div>
          <div className="card"><h3>Məlumatlar</h3><p>Yalnız sizə düşən şəxs adınızı və Instagram hesabınızı görür. Başqa heç kimə paylaşılmır.</p></div>
          <div className="card"><h3>Qayda</h3><p>Hər iştirakçı hədiyyə almalıdır. Hədiyyəsiz qalan şəxsə haqsızlıq olmasın deyə, hədiyyə almayanların ödənişi geri qaytarılmır.</p></div>
        </div>

        <h3 style={{ marginTop: "2em" }}>Zaman cədvəli</h3>
        <ul className="timeline">
          <li><strong>Qeydiyyat bağlanır</strong>{TARIXLER.qeydiyyat}</li>
          <li><strong>Püşkatma</strong>{TARIXLER.puskatma}</li>
          <li><strong>Təqdimat günü</strong>{TARIXLER.teqdimat}</li>
        </ul>
      </section>

      <section id="qeydiyyat" className="wrap">
        <h2>Qeydiyyat Instagram DM ilə</h2>
        <p className="lead">Saytda form yoxdur. İştirak üçün Instagram hesabımıza şəxsi mesaj yazın.</p>
        <p><a className="btn" href={IG_DM} target="_blank" rel="noopener noreferrer">Instagramda DM yaz</a></p>
        <h3 style={{ marginTop: "1.4em" }}>Mesajda nə yazmalısınız?</h3>
        <ul className="dm-list">
          <li>Ad və soyadınız</li>
          <li>Instagram hesabınız</li>
          <li>Cinsiniz (kişi / qadın)</li>
          <li>Paket: Standart, Premium və ya Date</li>
          <li>Premium üçün: hədiyyə alacağınızın cinsi. Premium iştirakçıların qarşı tərəfin kimliyini görəcəyini qəbul etmiş olursunuz.</li>
          <li>Date paketi üçün: sevgilinin ad, soyad və Instagram hesabı</li>
        </ul>
      </section>

      <section className="wrap faq">
        <h2>Tez-tez verilən suallar</h2>
        <details><summary>Hədiyyə üçün büdcə nə qədərdir?</summary><p>Minimum məbləğ qeydiyyatdan sonra bildiriləcək.</p></details>
        <details><summary>Hədiyyə almasam nə olur?</summary><p>Ödəniş geri qaytarılmır. Sizə düşən şəxs hədiyyəsiz qalmasın deyə bu qaydaya əməl etmək vacibdir.</p></details>
        <details><summary>Tək sayda iştirakçı olsa nə olur?</summary><p>Püşkatma bütün iştirakçılara hədiyyə düşəcək şəkildə qurulur. Ehtiyac olarsa sizinlə DM-də əlaqə saxlanılır.</p></details>
        <details><summary>Date paketində hədiyyə necə verilir?</summary><p>Cütlük üçün rezerv olunan məkanda bir-birinizə hədiyyələrinizi təqdim edirsiniz.</p></details>
      </section>

      <footer>
        <span>ScremSanta</span>
        <a href={IG_PAGE} target="_blank" rel="noopener noreferrer">Instagram</a>
      </footer>
    </main>
  );
}
