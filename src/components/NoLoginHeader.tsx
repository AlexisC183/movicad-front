import { Link } from 'react-router-dom';

const NoLoginHeader = ({ homeStyle }: { homeStyle?: boolean }) => {
  const linkClass = homeStyle
    ?
      'home-top-bar-link'
    :
      'no-login-layout-top-bar-link';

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
        <Link className={ linkClass } to='inicio-sesion'>
          <span className='no-login-top-bar-text'>Acceder</span>
        </Link>
        <Link className={ linkClass } to='registro'>
          <span className='no-login-top-bar-text'>Unirse</span>
        </Link>
      </div>
    </div>
  );
};

export default NoLoginHeader;
