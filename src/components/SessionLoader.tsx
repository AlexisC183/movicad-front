import type { IdRolePair, ResJso } from '../types';
import { useState } from 'react';
import { cases } from 'cases-conds';
import { consts, useFetch } from '../shared';

const SessionStatus = {
  LOADING: {},
  LOGGED_IN: {},
  LOGGED_OUT: {},
  UNKNOWN: {}
};

interface SessionLoaderProps {
  onLoggedIn: React.ReactNode | null;
  onLoggedOut: React.ReactNode | null;
  onUnknown: React.ReactNode | null;
}

const SessionLoader = ({
  onLoggedIn,
  onLoggedOut,
  onUnknown
}: SessionLoaderProps) => {
  const [ sessionStatus, setSessionStatus ] = useState(SessionStatus.LOADING);
  const api = consts.REMOTE + '/api/sessions/verify-session';

  useFetch<ResJso<{ idRolePair: IdRolePair | null }>>(api)
    .then(jso => {
      if (jso.status !== 'ok') {
        return;
      }

      setSessionStatus(
        jso.data.idRolePair
        ?
          SessionStatus.LOGGED_IN
        :
          SessionStatus.LOGGED_OUT
      );
    })
    .catch(() => setSessionStatus(SessionStatus.UNKNOWN));

    return cases(sessionStatus)
      .when(SessionStatus.LOGGED_IN, onLoggedIn)
      .when(SessionStatus.LOGGED_OUT, onLoggedOut)
      .when(SessionStatus.UNKNOWN, onUnknown)
      .otherwise(<div className='default-content'>Cargando...</div>);
};

export default SessionLoader;
