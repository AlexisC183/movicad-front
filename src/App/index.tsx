import type { ResJso } from '../types';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import DefaultDialog from '../components/DefaultDialog';
import Line from '../components/Line';
import SessionLoader from '../components/SessionLoader';
import { consts } from '../shared';

const App = () => {
  const [
    dialogChildren,
    setDialogChildren
  ] = useState<React.ReactNode | undefined>(undefined);

  const navigate = useNavigate();

  const logOut = () => {
    fetch(consts.REMOTE + '/api/sessions/log-out')
      .then(res => res.json() as Promise<ResJso<undefined>>)
      .then(jso => {
        if (jso.status !== 'ok') {
          return;
        }

        navigate('/inicio-sesion');
      })
      .catch(() => setDialogChildren(consts.NETWORK_ERR));
  };

  return (
    <>
      {
        dialogChildren && (
          <DefaultDialog onDismiss={ () => setDialogChildren(undefined) }>
            { dialogChildren }
          </DefaultDialog>
        )
      }
      <div className='app' inert={ !!dialogChildren }>
        <h1>¡Enhorabuena! ☑️</h1>
        <Line/>
        <div className='inline-centerer'>
          <button
            className='secondary-btn'
            type='button'
            onClick={ logOut }
          >
            Salir
          </button>
        </div>
      </div>
    </>
  );
};

const AppLoader = () =>
  <SessionLoader
    onLoggedIn={ <App/> }
    onLoggedOut={ <Navigate to='/inicio-sesion'/> }
    onUnknown={ <Navigate to='/'/> }
  />

export default AppLoader;
