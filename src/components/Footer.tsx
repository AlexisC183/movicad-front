import type { IconProps } from '@phosphor-icons/react';
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  TiktokLogoIcon,
  YoutubeLogoIcon
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { consts } from '../shared';

const Footer = () => {
  const iconProps: IconProps = {
    size: consts.FONT_SIZE * 2,
    color: 'white',
    weight: 'light'
  };

  return (
    <div className='flex-column'>
      <div className='footer-links'>
        <Link
          className='footer-link'
          to='guia'
        >
          Guía de uso
        </Link>
        <Link
          className='footer-link'
          to='privacidad'
        >
          Aviso de privacidad
        </Link>
        <Link
          className='footer-link'
          to='notificar-problema'
        >
          Notificar problema
        </Link>
      </div>
      <div className='footer-platforms'>
        <a
          target='_blank'
          href='https://www.youtube.com/@AACMexico'
        >
          <YoutubeLogoIcon { ...iconProps }/>
        </a>
        <a
          target='_blank'
          href='https://www.facebook.com/AACMexico'
        >
          <FacebookLogoIcon { ...iconProps }/>
        </a>
        <a
          target='_blank'
          href='https://www.instagram.com/AACMexico'
        >
          <InstagramLogoIcon { ...iconProps }/>
        </a>
        <a
          target='_blank'
          href='https://www.tiktok.com/@AACMexico'
        >
          <TiktokLogoIcon { ...iconProps }/>
        </a>
      </div>
      <span className='footer-copyright'>
        © { new Date().getFullYear() } AACMexico
      </span>
    </div>
  )
};

export default Footer;
