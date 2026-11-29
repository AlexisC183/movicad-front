import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './Layout';
import Login from './Login';
import Registration from './Registration';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route
        path='/'
        element={ <Layout/> }
      >
        <Route
          path='login'
          element={ <Login/> }
        />
        <Route
          path='registration'
          element={ <Registration/> }
        />
      </Route>
    </Routes>
  </BrowserRouter>
);
