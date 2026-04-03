import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';


const GuestRoute = () => {

    const { isAuthenticated } = useSelector((state) => state.auth);

    if(isAuthenticated) {
        return <Navigate to="/" replace />;
    }else{
        return <Outlet/>;
    }
  
}

export default GuestRoute