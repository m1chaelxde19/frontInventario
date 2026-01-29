import apiAxios from '../api/axios'
export const createUsuario = async (usuario) => {
    return apiAxios.post('/admin/usuarios', usuario);
}