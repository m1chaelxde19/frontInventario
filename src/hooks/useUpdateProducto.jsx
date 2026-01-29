import {useState} from "react";
import {updateProducto} from "../services/productoServices.jsx";

export const useUpdateProducto = () => {
    const [errorBackUpdate, setErrorBack] = useState({});
    const [loadingUpdate, setLoading] = useState(false);

    const actualizarProducto = async (producto) => {
        setErrorBack({});
        setLoading(true);

        try {
            const response = await updateProducto(producto);
            return response.data.producto;
        }catch(error) {
            const errors = error.response.errors;

            if (errors.response && errors.response.errors){
                setErrorBack(errors);
            }
        }finally {
            setLoading(false);
        }
    }

    return {loadingUpdate, errorBackUpdate,actualizarProducto};
}