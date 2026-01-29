import useForm from "../hooks/useForm.jsx"
import {Link, useNavigate} from "react-router-dom";
import {validarClave,validarUsuario} from "../utils/validaciones.jsx";
import {usePostLogin} from "../hooks/usePostLogin";
import {AuthContext} from "../utils/AuthContext.jsx";
import {useContext, useEffect, useState} from "react";

function Login(){
    const {loginUser,loading,errorLogin} = usePostLogin();
    const navigate = useNavigate();
    const {login,user} = useContext(AuthContext);
    const [usuario, setUsuario] = useState(()=>JSON.parse(user) ?? null);
    const [verClave, setVerClave] = useState(false);

    const initialData = {
        username: '',
        clave: '',
    };

    const onValid = (form)=>{
        let isError = false;
        let errors = {};

        console.log("Validando...");

        if(!form.username.trim()){
            errors.username = "Ingrese su nombre de usuario";
            isError = true;
        }else  if(!validarUsuario(form.username)){
            errors.username = "Solo se permiten letras, numeros y '-', debe tener 3 a 20 caracteres";
            isError = true;
        }

        if(!form.clave.trim()){
            errors.clave = "Ingrese su contraseña";
        }else if(!validarClave(form.clave)){
            errors.clave = "La contraseña debe tener de 8 a 12 caracteres, evite '--',o comillas";
            isError = true;
        }

        console.log("isError", isError);
        console.log("Errores: ",errors);

        return isError ? errors : {};
    }

    const {form,handleChange,error,validation} = useForm(initialData,onValid);


    useEffect(()=>{
        if (usuario){
            navigate("/dashboard");
        }
    });

    const handleSumbit = async (e) => {
        e.preventDefault();

        if(!validation()){
            console.log("Hay errores");
            return;
        }

        console.log("Enviando formulario...",form);
        const token = await loginUser(form);
        if (token){
            login(token);
            const usuarioObtenido = JSON.parse(user);
            setUsuario(usuarioObtenido);
            navigate("/dashboard");
        }
    }

    const verPassword = ()=>{
       setVerClave(!verClave);
    }

    return(
        <>
            <div className="h-screen flex flex-col items-center justify-center">
                <div className="flex justify-center items-center h-80 w-3/5 mx-auto">
                    <form onSubmit={handleSumbit}
                    className={"shadow-2xl h-80 w-4/5 flex flex-col justify-center pl-15"}>

                    <div className={"flex flex-col justify-center mb-4 py-3"}>
                        <label htmlFor="usuario" className={"label"}>Usuario</label>
                        <input type="text"
                               onChange={handleChange}
                               value={form.username}
                               name="username"
                               id="usuario"
                               placeholder={"Ingresar usuario....."}
                               className={`input ${error.username ? "border-red-500" : ""} outline-0 w-4/5`}
                        />
                        {error.username && <p role="alert" className="text-[13px] text-red-500">
                            {error.username}
                        </p>}
                    </div>

                    <div className={"flex flex-col justify-center mb-4 py-3"}>
                        <label htmlFor="password" className={"label"}>Contraseña</label>
                        <div>
                            <input type={verClave ? "text" : "password"}
                                   name="clave"
                                   onChange={handleChange}
                                   id="password"
                                   value={form.clave}
                                   className={`input ${error.clave ? 'border-red-500' : ''} outline-0 w-4/5`}
                            />
                            <button type={"button"} className={"cursor-pointer w-10 ml-1"}
                                    onClick={verPassword}><i className={`bi ${verClave ? 'bi-eye-fill' : 'bi-eye-slash-fill'} `}
                            ></i>
                            </button>

                            {error.clave &&
                                <p role="alert" className="text-[13px] text-red-500">
                                {error.clave}
                            </p>}
                        </div>
                    </div>

                    <div className={"mb-3"}>
                        <button type={"submit"}
                                className={"btn btn-primary w-4/5"}
                                disabled={loading}
                        >
                            {loading ? 'Iniciando sesion' : 'Ingresar'}
                        </button>
                    </div>

                        {errorLogin && <span className={"bg-error rounded-md  font-bold w-4/5 py-1 text-center"}>{errorLogin}</span>}

                    <div className={"w-4/5 py-1 text-[13px]"}>
                        <Link to={"/register"} className={"text-blue-400"}>Registrarse</Link>
                    </div>
                </form>
            </div>
            </div>
        </>
    );
}

export default Login;