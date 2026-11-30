import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Home from '.';
import Login from './Login';
import NoLoginLayout from './NoLoginLayout';
import Registration from './Registration';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route
        path='/'
        element={ <Home/> }
      />
      <Route
        path='/'
        element={ <NoLoginLayout/> }
      >
        <Route path='inicio-sesion' element={ <Login/> }/>
        <Route path='registro' element={ <Registration/> }/>
      </Route>
      <Route
        path='*'
        element={ null }
      />
    </Routes>
  </BrowserRouter>
);
