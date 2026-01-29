import {useEffect, useState} from "react";
import {getProductos} from "../services/productoServices.jsx";

export const useAllProductos = (estadoProducto) =>{
    const [productos,setProductos] = useState([]);
    const [error,setError] = useState(null);
    const [loading,setLoading] = useState(false);

    useEffect(()=>{
        let mounted = true;
        const products = async () => {
            if (!mounted) return;
            setError(null);
            setLoading(true);
            setProductos([])

            try {
                const response = await getProductos(estadoProducto);
                console.log(response.data);
                if (mounted) {
                    setProductos(response.data.productos || []);
                }
            }catch(error){
                if (mounted) {
                    console.log(error);
                    setError("No se pudo cargar los productos");
                }
            }finally{
                    if (mounted) setLoading(false);
            }
        }

        products();

        return () => {
            mounted = false;
        };
    },[estadoProducto]);
    return {error, loading,productos};
}