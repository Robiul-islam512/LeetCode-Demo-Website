import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter,createRoutesFromElements,Route,RouterProvider} from 'react-router-dom'
import Registration from './components/Registration.jsx'
import Login from "./components/Login.jsx";
import Problemset from "./components/problemset/Problemset.jsx";
import Description from "./components/problemset/Description.jsx";

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="" element={<App/>} >
            <Route path="/signup" element={<Registration/>}></Route>
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/problems" element={<Problemset/>}></Route>
            <Route path="/problems/:title/description" element={<Description/>}></Route>
        </Route>
    )
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
