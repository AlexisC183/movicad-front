import { Link } from 'react-router-dom';
import NoLoginHeader from './components/NoLoginHeader';
import VideoBackground from './components/VideoBackground';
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
    
            <h3>{title}</h3>
            { frontChild }
        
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
        <h2 className='hero-heading-2'>学生与高校汇聚一处</h2>
        <Link className='hero-link' to='registro'>Comenzar</Link>
      </div>
    </div>
    <div>
      <InfoCardButton
        title='The title'
        frontChild='The child'
        detail='The detail'
      />
    </div>
    </>
  );
};

export default Home;
