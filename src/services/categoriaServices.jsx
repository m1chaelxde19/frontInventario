import apiAxios from "../api/axios.jsx";

export const categorias = async ()=>{
    return await apiAxios.get('/content/categorias');
}