import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <div className="hero-section">
                <div className="hero-content fade-in">
                    <h1 className="hero-title">
                        Plateforme d'Apprentissage
                        <br />
                        <span className="gradient-text">en Ligne</span>
                    </h1>
                    <p className="hero-description">
                        Gérez vos cours, étudiants et inscriptions en toute simplicité.
                        <br />
                        Rejoignez notre communauté d'apprentissage moderne.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/signup" className="btn btn-primary btn-lg">
                            Commencer maintenant →
                        </Link>
                        <Link to="/login" className="btn btn-outline btn-lg">
                            Se connecter
                        </Link>
                    </div>
                </div>

                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">📚</div>
                        <h3>Cours Variés</h3>
                        <p>Accédez à une large gamme de cours avec des vidéos YouTube intégrées</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🎓</div>
                        <h3>Certificats PDF</h3>
                        <p>Obtenez des certificats officiels pour vos cours terminés</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">👥</div>
                        <h3>Gestion Facile</h3>
                        <p>Interface intuitive pour étudiants et professeurs</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <h3>Suivi de Progression</h3>
                        <p>Suivez votre progression et vos résultats en temps réel</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
