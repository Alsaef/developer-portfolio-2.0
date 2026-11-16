import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import LayOut from './LayOut/LayOut';
import Loading from './Components/Loading';
import { HelmetProvider } from 'react-helmet-async';

const Home = lazy(() => import('./Page/Home'));
const About = lazy(() => import('./Page/About'));
const Projects = lazy(() => import('./Page/Projects'));
const Resume = lazy(() => import('./Page/Resume'));
const NotFound = lazy(() => import('./Page/NotFound'));
const Clients = lazy(() => import('./Page/Clients'));
const Contact = lazy(() => import('./Page/Contact'));
const Certificate = lazy(() => import('./Page/Certificate'));

const router = createBrowserRouter([
  {
    path: "/",
    element: <LayOut />,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/projects",
        element: <Projects></Projects>,
      },
      {
        path: "/clients",
        element: <Clients></Clients>,
      },
      {
        path: "/contact",
        element: <Contact></Contact>,
      },
      {
        path: "/certificate",
        element: <Certificate></Certificate>,
      },
      {
        path: "/resume",
        element: <Resume></Resume>,
      },
      {
        path: "*",
        element: <NotFound></NotFound>,
      },
    ],
  },
]);
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <Suspense fallback={<Loading />}>
        <RouterProvider router={router} />
      </Suspense>
    </HelmetProvider>
  </React.StrictMode>,
)
