import {deleteProductoID} from "../services/productoServices.jsx";
import {useState} from "react";

export const useDeleteProduct = () =>{
    const [errorsBackend, setErrorsBackend] = useState({});
    const deleteProducto = async (id) => {
        try {
            const response = await deleteProductoID(id);
            return response.data.exito;
        }catch(error){
            const errors = error.response.data.errors;
            if(error.response && errors){
                setErrorsBackend({errors});
            }
        }
    }
    return {deleteProducto, errorsBackend};
}