import apiAxios from "../api/axios.jsx";

export const getProductos = async (estadoProducto) => {
    return apiAxios.get(`/content/productos/${estadoProducto}`);
}

export const createProducto = async (producto) => {
    return apiAxios.post('/admin/productos', producto);
}

export const updateProducto = async (producto) => {
    return apiAxios.put(`/admin/productos/update/${producto.id_producto}`, producto);
}

export const deleteProductoID = async (productoId) => {
    return apiAxios.delete(`/admin/productos/delete/${productoId}`);
}

export const searchByName = (name) =>{
    return apiAxios.get(`/content/productos/searchByName?nameProduct=${name}`);
}

export const searchByCategoria = (categoria) =>{
    return apiAxios.get(`/content/productos/searchByCategoria?categoria=${categoria}`);
}
