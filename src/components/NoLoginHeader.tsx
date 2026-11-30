import { Link } from 'react-router-dom';

const NoLoginHeader = () => {
  return (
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
        <Link className='no-login-top-bar-link' to='inicio-sesion'>Acceder</Link>
        <Link className='no-login-top-bar-link' to='registro'>Unirse</Link>
      </div>
    </div>
  );
};

export default NoLoginHeader;
