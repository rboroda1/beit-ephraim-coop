import './Hero.css'
import heroImage from '../assets/images/hero/bayit-group-pic.jpeg'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <img src={heroImage} alt="Bayit community group photo" className="hero-image" />
      </div>
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="hero-kicker">A student-run community since 1972</p>
          <h1 className="hero-title">Welcome to the Bayit</h1>
          <p className="hero-subtitle">
            Come live at the Beit Ephraim Food Co-Op!
          </p>
          <p className="hero-description">
            Columbia's pluralistic Jewish food co-op for undergraduate and graduate students
          </p>
          <button
            className="cta-button"
            onClick={() => document.getElementById('residents')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Learn About Living Here
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero