import heroBg from '../assets/hero-bg.png'

import { useNavigate } from 'react-router-dom'

import Navbar from '../components/Navbar'

function Home() {

  const navigate = useNavigate()

  return (

    <div className="app-container">

      <Navbar />

      <section className="hero">

        <div className="hero-background-wrapper">

          <img
            src={heroBg}
            alt="hero"
            className="hero-background"
          />

          <div className="hero-overlay"></div>

        </div>

        <div className="hero-content">

          <h1 className="hero-title">
            LEARNLOOP
          </h1>

          <p className="hero-tagline">
            Learn. Teach. Grow Together.
          </p>

          <div className="cta-group">

            <button
              className="cta-primary"
              onClick={() => navigate('/quest')}
            >
              Start Quest
            </button>

            <button className="cta-secondary">
              Become a Mentor
            </button>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Home