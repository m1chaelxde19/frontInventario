import {useState} from "react";
import {createUsuario} from "../services/usuarioServices.jsx";

export const useCreateUser = () => {
    const [errorUser, setErrorUser] = useState({});
    const [loading, setLoading] = useState(false);

    const createUser = async (form) => {
        setErrorUser({});
        setLoading(true);

        try {
            const response = await createUsuario(form);
            return response.data.usuario;
        }catch (error) {
            const errors = error.response.data.errors;
            setErrorUser(errors);
            console.log(error.response.data.errors);
        }finally {
            setLoading(false);
        }
    }
    return {loading, createUser,errorUser};
}