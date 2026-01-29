import {useCallback, useState} from "react";
import {searchByName} from "../services/productoServices.jsx";

export const useFilterProducto = () => {
    const [errorByName, setErrorByName] = useState(null);
    const [loading, setLoading] = useState(false);
    const buscarProductoByName = useCallback(async (name)=>{
        setErrorByName(null);
        setLoading(true);
        try {
            const response = await searchByName(name);
            return response.data.products;
        }catch(err){
            if(err.response.status === 404){
                setErrorByName("No se encontraron resultados")
            }else if(err.response.status === 400){
                setErrorByName("El nombre del producto esta vacio")
            }else {
                setErrorByName("Error con la conexcion del servidor");
            }
            console.log("Error al buscar un producto por su nombre: ",err);
            return [];
        }finally {
            setLoading(false);
        }
    },[]);
    return {errorByName,loading,buscarProductoByName};
}