/* eslint-disable react-refresh/only-export-components */
import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import LayOut from './LayOut/LayOut';

const Home = lazy(() => import('./Page/Home'));
const About = lazy(() => import('./Page/About'));
const Projects = lazy(() => import('./Page/Projects'));
const Resume = lazy(() => import('./Page/Resume'));
const NotFound = lazy(() => import('./Page/NotFound'));
const Clients = lazy(() => import('./Page/Clients'));
const Contact = lazy(() => import('./Page/Contact'));
const Certificate = lazy(() => import('./Page/Certificate'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LayOut />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/projects', element: <Projects /> },
      { path: '/clients', element: <Clients /> },
      { path: '/contact', element: <Contact /> },
      { path: '/certificate', element: <Certificate /> },
      { path: '/resume', element: <Resume /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
