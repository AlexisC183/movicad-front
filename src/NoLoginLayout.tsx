import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import DialogContext from './DialogContext';
import DefaultDialog from './components/DefaultDialog';
import NoLoginHeader from './components/NoLoginHeader';

const NoLoginLayout = () => {
  const [
    dialogChildren,
    setDialogChildren
  ] = useState<React.ReactNode | undefined>(undefined);

  return (
    <>
      {
        dialogChildren && (
          <DefaultDialog onDismiss={ () => setDialogChildren(undefined) }>
            { dialogChildren }
          </DefaultDialog>
        )
      }
      <div className='no-login-layout' inert={ !!dialogChildren }>
        <NoLoginHeader/>
        <DialogContext.Provider value={ setDialogChildren }>
          <Outlet/>
        </DialogContext.Provider>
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

export default NoLoginLayout;
