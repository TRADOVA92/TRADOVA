import React, { useState } from ‘react’;

export default function App() {
const [page, setPage] = useState(‘Accueil’);
const [balance, setBalance] = useState(10000);
const [answer, setAnswer] = useState(’’);
const [quizDone, setQuizDone] = useState(false);

const courses = [
{ title: ‘Apprendre le Forex’, level: ‘Débutant’, icon: ‘💱’, description: ‘Comprendre les paires de devises, les graphiques et le marché Forex.’ },
{ title: ‘Les cryptomonnaies’, level: ‘Débutant’, icon: ‘₿’, description: ‘Découvrir Bitcoin, Ethereum et le fonctionnement de la blockchain.’ },
{ title: ‘La bourse’, level: ‘Intermédiaire’, icon: ‘📈’, description: ‘Comprendre les actions, les indices et les investissements.’ },
{ title: ‘Gestion des risques’, level: ‘Essentiel’, icon: ‘🛡️’, description: ‘Apprendre à protéger son capital et éviter les erreurs.’ }
];

const navItems = [‘Accueil’, ‘Formations’, ‘Glossaire’, ‘Quiz’, ‘Simulateur’];

return (
<a className=“logo” href=”#” onClick={() => setPage(‘Accueil’)}>
TRADOVA
APPRENDRE • COMPRENDRE • PROGRESSER
  <nav className="navigation">
    {navItems.map(item => (
      <button
        key={item}
        className={page === item ? 'nav-link active' : 'nav-link'}
        onClick={() => setPage(item)}
      >
        {item}
      </button>
    ))}
  </nav>
  <main>
    {page === 'Accueil' && (
      <>
        <section className="hero">
          <span className="eyebrow">BIENVENUE CHEZ TRADOVA</span>
          <h1>Comprends les marchés.<br /><span>Construis ton avenir.</span></h1>
          <p>La finance devient accessible à tous. Apprends le Forex, les cryptomonnaies et la bourse à ton rythme.</p>
          <button className="primary-btn" onClick={() => setPage('Formations')}>Commencer à apprendre →</button>
          <div className="hero-stats">
            <div><strong>100%</strong><small>Éducation</small></div>
            <div><strong>0 $</strong><small>Argent réel requis</small></div>
            <div><strong>24/7</strong><small>Apprentissage</small></div>
          </div>
        </section>
        <section className="section">
          <span className="eyebrow">TON PARCOURS</span>
          <h2>Apprends les bases de la finance</h2>
          <div className="course-grid">
            {courses.map(course => (
              <article className="course-card" key={course.title}>
                <span className="course-icon">{course.icon}</span>
                <small>{course.level}</small>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <button className="text-btn" onClick={() => setPage('Formations')}>Découvrir →</button>
              </article>
            ))}
          </div>
        </section>
        <section className="info-banner">
          <h2>Entraîne-toi sans risquer ton argent.</h2>
          <p>Découvre notre simulateur de trading avec de l'argent virtuel.</p>
          <button className="primary-btn" onClick={() => setPage('Simulateur')}>Essayer le simulateur →</button>
        </section>
      </>
    )}
    {page === 'Formations' && (
      <section className="section">
        <span className="eyebrow">NOS FORMATIONS</span>
        <h1>Développe tes connaissances</h1>
        <p>Des notions simples pour comprendre les marchés financiers.</p>
        <div className="course-grid">
          {courses.map(course => (
            <article className="course-card" key={course.title}>
              <span className="course-icon">{course.icon}</span>
              <small>{course.level}</small>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p>Commence par comprendre les définitions, les risques et les mécanismes essentiels avant de passer à la pratique.</p>
            </article>
          ))}
        </div>
      </section>
    )}
    {page === 'Glossaire' && (
      <section className="section">
        <span className="eyebrow">DICTIONNAIRE FINANCIER</span>
        <h1>Le glossaire TRADOVA</h1>
        {[
          ['Forex', 'Marché international où les devises sont échangées.'],
          ['Trading', 'Achat et vente d’actifs sur les marchés financiers.'],
          ['Action', 'Part de propriété dans une entreprise.'],
          ['Crypto-monnaie', 'Actif numérique utilisant généralement la cryptographie.'],
          ['Spread', 'Différence entre le prix d’achat et le prix de vente.'],
          ['Levier', 'Mécanisme qui augmente l’exposition au marché et aussi les risques.'],
          ['Stop Loss', 'Ordre destiné à limiter une perte potentielle.'],
          ['Volatilité', 'Mesure de l’ampleur des variations d’un prix.']
        ].map(([word, definition]) => (
          <article className="glossary-item" key={word}>
            <h3>{word}</h3>
            <p>{definition}</p>
          </article>
        ))}
      </section>
    )}
    {page === 'Quiz' && (
      <section className="section quiz-box">
        <span className="eyebrow">TESTE TES CONNAISSANCES</span>
        <h1>Quiz financier</h1>
        <h3>Que signifie le mot Forex ?</h3>
        {['Le marché des devises', 'Le marché immobilier', 'Une monnaie numérique'].map(option => (
          <button className={answer === option ? 'answer selected' : 'answer'} key={option} onClick={() => { setAnswer(option); setQuizDone(false); }}>
            {option}
          </button>
        ))}
        <button className="primary-btn" disabled={!answer} onClick={() => setQuizDone(true)}>Vérifier ma réponse</button>
        {quizDone && <p className="quiz-result">{answer === 'Le marché des devises' ? 'Bravo ! Bonne réponse 🎉' : 'Pas tout à fait. La bonne réponse est : le marché des devises.'}</p>}
      </section>
    )}
    {page === 'Simulateur' && (
      <section className="section simulator">
        <span className="eyebrow">ENVIRONNEMENT D'ENTRAÎNEMENT</span>
        <h1>Simulateur de trading</h1>
        <p>Entraîne-toi avec un solde fictif. Aucun argent réel n'est utilisé.</p>
        <div className="balance-card">
          <small>TON SOLDE VIRTUEL</small>
          <h2>{balance.toLocaleString('fr-FR')} $</h2>
          <span>Capital de démonstration</span>
        </div>
        <h3>Simulation pédagogique</h3>
        <p>Choisis une action pour comprendre l'évolution d'un portefeuille fictif.</p>
        <button className="primary-btn" onClick={() => setBalance(balance + 100)}>Simuler un gain de 100 $</button>
        <button className="secondary-btn" onClick={() => setBalance(Math.max(0, balance - 100))}>Simuler une perte de 100 $</button>
        <button className="text-btn" onClick={() => setBalance(10000)}>Réinitialiser le solde</button>
      </section>
    )}
  </main>
  <footer className="footer">
    <h2>TRA<span>DOVA</span></h2>
    <p>Apprendre aujourd'hui. Comprendre demain.</p>
    <p>© 2026 TRADOVA. Tous droits réservés.</p>
    <small>Plateforme éducative. Le simulateur utilise uniquement de l'argent fictif. Le trading comporte des risques.</small>
  </footer>
</div>

);
}
