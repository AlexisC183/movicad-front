import { Link } from 'react-router-dom';
import NoLoginHeader from './components/NoLoginHeader';
import VideoBackground from './components/VideoBackground';

const Home = () => {
  return (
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
  );
};

export default Home;
