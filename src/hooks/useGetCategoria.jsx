import {useEffect, useState} from "react";
import {categorias} from "../services/categoriaServices.jsx";

export const useCategorias = () =>{
    const [listCategorias, setListCategorias] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const dataCategorias = async () => {
            if (!mounted) return;

             setLoading(true);
             setListCategorias([]);
             setError(null);

             try {
                 const response = await categorias();

                 console.log(response.data.listCategorias);

                 if (mounted){
                     setListCategorias(response.data.listCategorias || []);
                 }
             }catch (error) {
                 if (mounted) {
                     console.log(error);
                     setError("No se pudo cargar los productos");
                 }
             }finally {
                 if (mounted) setLoading(false);
             }
        }
        dataCategorias();

        return () =>{
            mounted = false;
        };
    },[]);

    return {listCategorias, error, loading};
}