import apiAxios from '../api/axios'
export const getUsers = () =>{
    return apiAxios.get('/usuarios')
};

export const login = async (form) =>{
    return apiAxios.post('/auth/login', form)
}
