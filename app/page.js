"use client";
import { useState } from "react";

const steps = [
  "Qeydiyyatdan keçin və paketinizi seçin.",
  "Ödənişi edin, iştirakınız təsdiqlənsin.",
  "Qeydiyyat bağlanandan sonra sistem püşkatma aparır.",
  "Kabinetinizdə hədiyyə alacağınız tələbənin adını görün.",
  "Hədiyyəni təqdimat günü təyin olunan məkanda təhvil verin.",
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
  const [pkg, setPkg] = useState("standard");
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);

  function submit(e) {
    e.preventDefault();
    setSent(true); // Hələlik yalnız nümayiş. Real saxlama 3-cü mərhələdə.
  }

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
          <a href="#qaydalar">Qaydalar</a>
          <a href="#paketler">Paketlər</a>
          <a href="#qeydiyyat" className="btn small">Qeydiyyat</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <div className="hero-text">
          <h1>Kimə hədiyyə alacağını yalnız sən bilirsən.</h1>
          <p>Universitet tələbələri üçün anonim Yeni il hədiyyə püşkatması. Qeydiyyatdan keç, adın düşən tələbəyə hədiyyə al, təqdimat günü sürpriz et.</p>
          <a href="#qeydiyyat" className="btn">İştirak et</a>
        </div>
        <Tree />
      </section>

      <div className="garland" aria-hidden="true" />

      <section id="haqqinda" className="wrap">
        <h2>Layihə haqqında</h2>
        <p className="lead">ScremSanta tələbələri bir-birinə hədiyyə vasitəsilə yaxınlaşdırır. Sistem iştirakçıları avtomatik cütləşdirir, heç kim özünə düşmür, hər kəs bir nəfərə hədiyyə alır və bir nəfərdən hədiyyə alır.</p>
      </section>

      <section id="qaydalar" className="wrap">
        <h2>İştirak qaydaları</h2>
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
        </div>
      </section>

      <section id="qeydiyyat" className="wrap">
        <h2>Qeydiyyat</h2>
        {sent ? (
          <p className="done">Məlumatlarınız qəbul edildi. Ödəniş və hesab mərhələləri tezliklə aktiv olacaq.</p>
        ) : (
          <form onSubmit={submit} className="form">
            <label>Ad<input required name="ad" autoComplete="given-name" /></label>
            <label>Soyad<input required name="soyad" autoComplete="family-name" /></label>
            <label>E-poçt<input required type="email" name="email" autoComplete="email" /></label>
            <label>Instagram hesabı<input required name="instagram" placeholder="@istifadeci" /></label>
            <label>Cinsiniz
              <select required name="cins" defaultValue="">
                <option value="" disabled>Seçin</option>
                <option>Kişi</option>
                <option>Qadın</option>
              </select>
            </label>
            <fieldset>
              <legend>Paket</legend>
              <label className="radio"><input type="radio" name="paket" checked={pkg === "standard"} onChange={() => setPkg("standard")} /> Standart — 5 AZN</label>
              <label className="radio"><input type="radio" name="paket" checked={pkg === "premium"} onChange={() => setPkg("premium")} /> Premium — 10 AZN</label>
            </fieldset>
            {pkg === "premium" && (
              <>
                <label>Hədiyyə alacağınızın cinsi
                  <select required name="hedef" defaultValue="">
                    <option value="" disabled>Seçin</option>
                    <option>Kişi</option>
                    <option>Qadın</option>
                    <option>Fərqi yoxdur</option>
                  </select>
                </label>
                <label className="check">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
                  Premium iştirakçıların qarşı tərəfin kimliyini görəcəyini bilirəm və bununla razıyam.
                </label>
              </>
            )}
            <button className="btn" type="submit">Qeydiyyatı göndər</button>
          </form>
        )}
      </section>

      <footer>
        <span>ScremSanta</span>
        <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">Instagram</a>
      </footer>
    </main>
  );
}
