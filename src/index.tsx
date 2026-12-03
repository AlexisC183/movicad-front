import { Link } from 'react-router-dom';
import NoLoginHeader from './components/NoLoginHeader';
import VideoBackground from './components/VideoBackground';
import VSeparator from './components/VSeparator';
import Footer from './components/Footer';
import { ChatCircleDotsIcon, CheckCircleIcon, FoldersIcon } from '@phosphor-icons/react';
import { useState } from 'react';

interface InfoCardButtonProps {
  title: string;
  frontChild: React.ReactNode | null;
  detail: string;
}

function InfoCardButton({
  title,
  frontChild,
  detail,
}: InfoCardButtonProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flip-scene">
      <button
        type="button"
        className={`flip-button ${isFlipped ? 'is-flipped' : ''}`}
        onClick={() => setIsFlipped((prev) => !prev)}
        aria-expanded={isFlipped}
        aria-label={
          isFlipped
            ? `${title}: showing detail. Click to return to front.`
            : `${title}: this is front. Click to flip and see detail.`
        }
      >
        {/* Front Face */}
        <div className="flip-face" aria-hidden={isFlipped}>
          { frontChild }
          <VSeparator/>
          <span>{title}</span>
        </div>

        {/* Back Face */}
        <div className="flip-face flip-face--back" aria-hidden={!isFlipped}>
          { detail }
        </div>
      </button>
    </div>
  );
}

const Home = () => {
  return (
    <>
      <div className='home'>
        <VideoBackground
          src='/chinamex.mp4'
          poster='/chinamex.jpeg'
        />
        <NoLoginHeader homeStyle/>
        <div className='hero-content'>
          <h1 className='hero-heading'>Movilidad que no conoce fronteras, solo países</h1>
          <span className='hero-text'>Estudiantes y universidades en un solo lugar</span>
          <Link className='hero-link' to='registro'>Comenzar</Link>
        </div>
      </div>
      <div className='home-section'>
        <h3>Características</h3>
        <VSeparator size={ 25 }/>
        <div className='cards-div'>
          <InfoCardButton
            title='Universidades'
            frontChild={
              <img
                className='card-img'
                src='/university.jpeg'
                alt='Universidades'
              />
            }
            detail='Perfiles que todos pueden visitar'
          />
          <InfoCardButton
            title='Convocatorias'
            frontChild={
              <img
                className='card-img'
                src='/students.jpeg'
                alt='Convocatorias'
              />
            }
            detail='Búsqueda por múltiples criterios'
          />
          <InfoCardButton
            title='Materiales'
            frontChild={ <FoldersIcon size={ 150 } weight='thin'/> }
            detail='Foros y archivos oficiales'
          />
          <InfoCardButton
            title='Mensajes'
            frontChild={ <ChatCircleDotsIcon size={ 150 } weight='thin'/> }
            detail='Comunicación fluida personal y en grupo'
          />
          <InfoCardButton
            title='Validaciones'
            frontChild={ <CheckCircleIcon size={ 150 } weight='thin'/> }
            detail='Escaneo inteligente de contenido antes de tomar la siguiente decisión'
          />
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default Home;
