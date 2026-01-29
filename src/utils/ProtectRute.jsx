import {useContext} from "react";
import {AuthContext} from "./AuthContext.jsx";
import {Navigate, Outlet} from "react-router-dom";

const Provider = ({roles}) => {
    const {user} = useContext(AuthContext);
    if(!user) return <Navigate to="/login" replace={true}/>;
    const usuario = JSON.parse(user);
    if (roles && !roles.includes(usuario.data.rol)) {
        return <Navigate to={"/unauthorized"} replace={true}></Navigate>
    }

    return <Outlet></Outlet>;
}

export default Provider;