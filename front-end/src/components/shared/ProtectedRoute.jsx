import { useSelector } from "react-redux";
import { Navigate, Outlet } from 'react-router-dom';


import React from 'react'

function ProtectedRoute() {
    
const {isAuthenticated} = useSelector(state => state.auth);

// SI isAuthenticated est FAUX, on le jette vers la page login.
if (!isAuthenticated){
  // Note: on utilise le composant Navigate , pas le hook useNavigate ici.
  return <Navigate to="/login" repleace />

}
  return <Outlet/>
  
}

export default ProtectedRoute
