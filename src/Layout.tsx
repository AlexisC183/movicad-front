import { Link, Outlet, useLocation } from 'react-router-dom';
import VideoBackground from './components/VideoBackground';

const Layout = () => {
  const isForm = useLocation().pathname.length > 1;

  return (
    <>
      <Outlet/>
      <div className='no-login-layout' inert={ isForm }>
        <VideoBackground
          src='/chinamex.mp4'
          poster='/chinamex.jpeg'
        />
        <div className='flex'>
          <div className='no-login-top-bar-logo-div'>
            <Link className='flex' to='/'>
              <img
                className='logo'
                src='/logo.png'
                alt='Logo'
              />
            </Link>
          </div>
          <div className='no-login-top-bar-controls'>
            <Link
              className='no-login-top-bar-link'
              to='inicio-sesion'
            >
              Acceder
            </Link>
            <Link
              className='no-login-top-bar-link'
              to='registro'
            >
              Unirse
            </Link>
          </div>
        </div>
        <div className='no-login-bottom-bar'>
          <Link
            className='no-login-bottom-bar-link'
            to='guia'
          >
            Guía de uso
          </Link>
          <Link
            className='no-login-bottom-bar-link'
            to='privacidad'
          >
            Aviso de privacidad
          </Link>
          <Link
            className='no-login-bottom-bar-link'
            to='notificar-problema'
          >
            Notificar problema
          </Link>
        </div>
      </div>
    </>
  );
};

export default Layout;
