import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './All-Pages/Root-Page/Root.jsx';
import Home from './All-Pages/Home-Page/Home.jsx';
import Apps from './All-Pages/Apps-Page/Apps.jsx';
import Install from './All-Pages/Installation-Page/Install.jsx';
import Error from './All-Pages/Error-Page/Error.jsx';
import Details from './All-Pages/Details-Section/Details.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true,
        path: '/',
        loader: async()=>{
          const res = await fetch('/Data.json');
          const data = await res.json();
          return data;
        },
        Component: Home },
      {path: 'apps',
        loader:async()=>{
          const res = await fetch('/Data.json');
          const data = await res.json();
          return data;
        } ,
        Component: Apps},
        {
          path: 'Details/:Id',
          loader:async()=>{
          const res = await fetch('/Data.json');
          const data = await res.json();
          return data;
        } ,
        Component: Details
        },
      {path: 'installation',
        loader:async()=>{
          const res = await fetch('/Data.json');
          const data = await res.json();
          return data;
        } ,
         Component: Install}
    ],
    errorElement: <Error>
      <Error></Error>
    </Error>
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
