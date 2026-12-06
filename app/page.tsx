import Link from 'next/link';
import { T } from '@/lib/core';
import { Card } from '@/components/Library';
import Typewriter from '@/components/Typewriter';
const ADV = [["On s'occupe de tout", 'Vous nous donnez vos informations, nous créons le site, la fiche Google et le WhatsApp Business.'], ['En ligne en 7 jours', 'Un modèle pensé pour votre métier, personnalisé à vos couleurs, parfait sur téléphone.'], ['Dès 190 €', "Un prix annoncé à l'avance, payable en plusieurs fois, avec une démonstration avant de payer."]];
export default function Home() {
  const feat = ['r2', 'b2', 't1'].map((id) => T.find((t: any) => t.id === id));
  return (<>
    <section className="hero-cine">
      <div className="hero-cine-img" aria-hidden="true">
        <svg className="hd hd1" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={2.5}><rect x="6" y="10" width="52" height="34" rx="2"/><path d="M24 52h16M32 44v8"/></svg>
        <svg className="hd hd2" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={2.5}><rect x="5" y="9" width="54" height="46" rx="3"/><path d="M5 20h54M13 14.5h.01M20 14.5h.01M27 14.5h.01"/><path d="M16 29l8 7-8 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <svg className="hd hd3" viewBox="0 0 48 64" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M24 60S4 38 4 23a20 20 0 0 1 40 0c0 15-20 37-20 37z"/><circle cx="24" cy="23" r="7"/></svg>
        <svg className="hd hd4" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={2.5}><rect x="5" y="9" width="54" height="46" rx="3"/><path d="M5 20h54M13 14.5h.01M20 14.5h.01M27 14.5h.01"/><path d="M16 29l8 7-8 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <svg className="hd hd5" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={2.5}><rect x="6" y="10" width="52" height="34" rx="2"/><path d="M24 52h16M32 44v8"/></svg>
        <svg className="hd hd6" viewBox="0 0 48 64" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M24 60S4 38 4 23a20 20 0 0 1 40 0c0 15-20 37-20 37z"/><circle cx="24" cy="23" r="7"/></svg>
      </div>
      <div className="hero-cine-wrap">
        <span className="eye">Création de sites internet professionnels</span>
        <Typewriter text="Votre entreprise mérite sa place sur Internet." />
        <p className="sr">Votre entreprise mérite sa place sur Internet.</p>
        <p className="lead">Créez une présence digitale professionnelle en quelques étapes. Découvrez nos modèles, choisissez votre style et donnez une nouvelle dimension à votre entreprise.</p>
        <div className="cta"><Link href="/modeles" className="btn b-coral">Découvrir les modèles</Link><Link href="/creer" className="btn b-white">Créer mon site</Link></div>
      </div>
      <div className="hero-scroll" aria-hidden="true"></div>
    </section>
    <section className="sec"><div className="wrap"><div className="head"><span className="eye">Pourquoi WEBIKA</span><h2>Simple, rapide, à votre image.</h2></div>
      <div className="g3">{ADV.map((a, i) => <div className="adv" key={i}><span className="n">0{i + 1}</span><h3>{a[0]}</h3><p>{a[1]}</p></div>)}</div></div></section>
    <section className="sec" style={{ background: 'var(--soft)' }}><div className="wrap"><div className="head"><span className="eye">Nos modèles</span><h2>Un aperçu de la bibliothèque.</h2><p>Trois modèles parmi cinquante. Ouvrez une démonstration pour voir le site complet.</p></div>
      <div className="g3">{feat.map((t: any) => <Card key={t.id} t={t} />)}</div><div style={{ marginTop: 28 }}><Link href="/modeles" className="btn b-ink">Voir les 50 modèles</Link></div></div></section>
  </>);
}
