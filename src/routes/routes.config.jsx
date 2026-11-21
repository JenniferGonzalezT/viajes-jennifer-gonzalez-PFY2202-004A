/* eslint-disable react-refresh/only-export-components */
import { lazy } from 'react';

const Home = lazy(() => import('../pages/Home'));
const DetalleDestino = lazy(() => import('../pages/DetalleDestino'));
const NotFound = lazy(() => import('../pages/NotFound'));

export const rutasApp = [
  { path: '/', element: <Home /> },
  { path: '/destino/:id', element: <DetalleDestino /> },
  { path: '*', element: <NotFound /> },
];
