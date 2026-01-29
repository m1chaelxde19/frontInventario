import {useEffect,useState} from "react";
import {getUsers} from "../services/authServices";
export const useGetUsers = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getUsers()
            .then((response) => {
                const listUsuarios = response.data.data.usuarios;
                console.log(listUsuarios);
                setUsers(listUsuarios);
            })
            .catch(
                (error) => {console.log(error)}
            );
    },[]);
    return {users};
}