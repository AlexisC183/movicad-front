import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import DialogContext from './DialogContext';
import Dialog from './components/Dialog';
import NoLoginHeader from './components/NoLoginHeader';
import { consts } from './shared';

const NoLoginLayout = () => {
  const [
    dialogChildren,
    setDialogChildren
  ] = useState<React.ReactNode | undefined>(undefined);

  return (
    <>
      {
        dialogChildren && (
          <Dialog
            classes={ {
              bottomButton: 'primary-btn',
              childrenDiv: 'dialog-children',
              cornerButton: 'secondary-round-btn',
              dialog: 'dialog'
            } }
            styles={ { cornerButtonIcon: { size: consts.FONT_SIZE } } }
            onDismiss={ () => setDialogChildren(undefined) }
          >
            { dialogChildren }
          </Dialog>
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
