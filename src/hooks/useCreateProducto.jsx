import {createProducto} from "../services/productoServices.jsx";
import {useState} from "react";

export const useCreateProducto = () => {
    const [errorBack, setErrorBack] = useState({});
    const [loading, setLoading] = useState(false);

    const createdProducto = async (producto) => {
        setErrorBack({});
        setLoading(true);
        try {
            const response = await createProducto(producto);
            return response.data.productoCreado;
        }catch(error) {
            const errorObtenido = error.response.data.errors;

            if (error.response && errorObtenido) {
                setErrorBack(errorObtenido);
            }
            console.error("Error al momento de crear el producto: ", errorObtenido);
            console.log(error.response.data);
        }finally {
            setLoading(false);
        }
    }

    return {errorBack, loading,createdProducto};
}