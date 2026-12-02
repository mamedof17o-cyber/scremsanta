"use client";
import { useState } from "react";

const steps = [
  "Qeydiyyatdan keçin və paketinizi seçin.",
  "Ödənişi edin, iştirakınız təsdiqlənsin.",
  "Qeydiyyat bağlanandan sonra sistem püşkatma aparır.",
  "Kabinetinizdə hədiyyə alacağınız tələbənin adını görün.",
  "Hədiyyəni təqdimat günü təyin olunan məkanda təhvil verin.",
];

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
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} style={{ left: `${(i * 4.3) % 100}%`, animationDelay: `${(i % 8) * -1.7}s`, animationDuration: `${9 + (i % 5) * 2}s` }} />
        ))}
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
        <h1>Kimə hədiyyə alacağını yalnız sən bilirsən.</h1>
        <p>Universitet tələbələri üçün anonim Yeni il hədiyyə püşkatması. Qeydiyyatdan keç, adın düşən tələbəyə hədiyyə al, təqdimat günü sürpriz et.</p>
        <a href="#qeydiyyat" className="btn">İştirak et</a>
      </section>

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
