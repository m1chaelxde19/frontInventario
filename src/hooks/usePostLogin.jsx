import {login} from "../services/authServices";
import {useState} from "react";

export const usePostLogin = () => {
    const [errorLogin, setErrorLogin] = useState("");
    const [loading, setLoading] = useState(false);

    const loginUser = async (form) => {
        setErrorLogin("");
        setLoading(true);
        try {
            const response = await login(form);
            return  response.data.token;
        }catch(err){
            console.log(err.response);
            if(err.response.data.message){
                setErrorLogin(err.response.data.message);
            }
        }finally {
            setLoading(false);
        }
    }

    return {loginUser,loading, errorLogin};
}