import {useEffect} from "react";
import { useNavigate} from "react-router-dom";
import {useContext} from "react";
import {AuthContext} from "../utils/AuthContext.jsx";

function Logout() {
    const token = localStorage.getItem("token");
    const {logout} = useContext(AuthContext);

    const navigate = useNavigate();
    useEffect(()=>{
        if (token) {
            logout();
            navigate("/login");
        }else{
            navigate("/login");
        }
    })
}

export default Logout;