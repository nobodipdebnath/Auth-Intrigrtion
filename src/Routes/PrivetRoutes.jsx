import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Navigate } from 'react-router';
import { useLocation } from 'react-router';

const PrivetRoutes = ({children}) => {

    const {user, loading} = use(AuthContext);
    const location = useLocation();
    // console.log(location.pathname);

    if(loading){
        return <span className="loading loading-bars loading-xl"></span>
    }

    if(!user){
        return <Navigate state={location?.pathname} to ='/login'></Navigate>
    }

    return children;
};

export default PrivetRoutes;