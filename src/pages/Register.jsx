import {Link, useNavigate} from "react-router-dom";
import useForm from "../hooks/useForm";
import {validarClave, validarUsuario} from "../utils/validaciones.jsx";

import {useCreateUser} from "../hooks/useCreateUser.jsx";
import {useEffect, useState} from "react";
function Register() {
    const navidate = useNavigate();
    const initialData ={
        'username':'',
        'clave':'',
        'correo':'',
        'repeat_password':'',
    };
    const [message, setMessage] = useState('');

    const onValid = (form) =>{
        const errores = [];
        if(!form.username.trim()){
            errores['username']= 'Ingresa un nombre para tu usuario';
        }else if(!validarUsuario(form.username)){
            errores['username']= 'Solo se permiten letras, numeros, debe tener 3 a 20 caracteres';
        }

        if(!form.correo.trim()){
            errores['correo'] = 'Ingresa un correo electronico';
        }

        if(!form.clave.trim()){
            errores['clave'] = 'Ingresa tu contraseña';
        }else  if (!validarClave(form.clave)){
            errores['clave']  = "Debe tener al menos 8 caracteres, contener al menos una letra y un numero";
        }

        if(!form.repeat_password.trim()){
            errores['repeat_password'] = 'Ingresa de nuevo tu contraseña';
        }

        if (form.clave !== form.repeat_password){
            console.log("la contraseña ingresada no es la misma");
            errores['repeat_password'] = 'La contraseña que ingresaste debe coincidir';
        }

        console.log(form);
        return errores ? errores : [];
    }

    const {form,handleChange,error,validation} = useForm(initialData,onValid);
    const {loading, createUser,errorUser} = useCreateUser();

    useEffect(() => {
        if (Object.keys(errorUser).length > 0){

            console.log("Errores de validacion de parte del servidor: ",errorUser)
        }
    },[errorUser]);

    const handleSubmit = async (e) =>{
        e.preventDefault();

        if (!validation()){
            return;
        }

        console.log("enviando formulario");
        const usuarioCreado =  await createUser(form);

        if (usuarioCreado){
            console.log("Usuario creado: ",usuarioCreado);
            setMessage("Registro exitoso");
            setTimeout(()=>{
                navidate('/login');
            },2000);
        }
    }
    return(
        <>
            <div className="w-screen md:w-[50%] md:h-80 my-5 mx-auto p-5">
                <h1 className={"text-center"}>{message ? message : "Registrate"}</h1>
                <form className={"bg-gray-50 flex flex-col justify-center items-center"}
                onSubmit={handleSubmit}>
                    <div className={"grid grid-cols-1 gap-4 p-5 h-9/12"}>
                        <div className={""}>
                            <label htmlFor="username" className={"label text-[15px]"}>Usuario</label>
                            <input
                                type="text"
                                name="username"
                                id="username"
                                placeholder={"Ingresa un nombre de usuario"}
                                className={`input ${error.username ? 'border-red-500' : errorUser.username ? 'border-red-500' : ''} input-sm outline-0`}
                                onChange={handleChange}
                                value={form.username}
                            />
                            {error.username && <p className={"text-[13px] text-red-500"}>{error.username}</p>}
                            {errorUser.username && <p className={"text-red-500 text-[13px]"}>{errorUser.username}</p>}
                        </div>
                        <div>
                            <label htmlFor="correo" className={"label text-[15px]"}>Correo</label>
                            <input
                                type="email"
                                name="correo"
                                id="correo"
                                placeholder={"Ingresa un correo valido"}
                                className={`input ${error.correo ? 'border-red-500' : errorUser.correo ? 'border-red-500' : ''} input-sm outline-0`}
                                onChange={handleChange}
                                value={form.correo}
                            />
                            {error.correo && <p className={"text-[13px] text-red-500"}>{error.correo}</p>}
                            {errorUser.correo && <p className={"text-red-500 text-[13px]"}>{errorUser.correo}</p>}
                        </div>
                        <div>
                            <label htmlFor="password" className={"label text-[15px]"}>Contraseña</label>
                            <input
                                type="text"
                                name="clave"
                                id="password"
                                placeholder={"Ingresa una contraseña"}
                                className={`input ${error.clave ? 'border-red-500' : ''}
                                 
                                 input-sm outline-0`}
                                onChange={handleChange}
                                value={form.clave}
                            />
                            {error.clave && <p className={"text-[13px] text-red-500"}>{error.clave}</p>}
                        </div>
                        <div>
                            <label htmlFor="reptPassword" className={"label text-[15px]"}>Repetir contraseña</label>
                            <input
                                type="text"
                                name="repeat_password"
                                placeholder={"Confirma tu contraseña"}
                                id="reptPassword"
                                className={`input ${error.repeat_password ? 'border-red-500' : ''} input-sm outline-0`}
                                onChange={handleChange}
                                value={form.repeat_password}
                            />
                            {error.repeat_password && <p className={"text-[13px] text-red-500"} >{error.repeat_password}</p>}
                        </div>
                        <div className={"flex justify-around items-center"}>
                            <button type="submit" className={"btn btn-primary"} disabled={loading}>{loading ? 'Creando':'Registrar'}</button>
                            <button type="button" className={"btn btn-accent"}>
                                <Link to={'/login'}>Cancelar</Link>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}
export default Register