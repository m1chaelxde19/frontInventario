import useForm from "../hooks/useForm.jsx";
import {useCategorias} from "../hooks/useGetCategoria.jsx";
import {
    validateDescriptionProduct,
    validateNameProduct,
    validatePrice,
    validateStock
} from "../utils/validaciones.jsx";
import {useCreateProducto} from "../hooks/useCreateProducto.jsx";
import {useContext, useEffect, useMemo, useState} from "react";
import {useUpdateProducto} from "../hooks/useUpdateProducto.jsx";
import {AuthContext} from "../utils/AuthContext.jsx";

function RegistrarProducto({agregarNuevoProducto,productoEditar}) {

    const {user} = useContext(AuthContext);
    const [action,setAction] = useState( 'Guardar');

    const usuario = JSON.parse(user);
    
    const {listCategorias} = useCategorias();

    const initialData = useMemo(() => ({
        id_usuario: usuario.sub,
        nombre: '',
        descripcion: '',
        precio: 0.0,
        stock: 0,
        id_categoria: 0,
        estado: 1
    }),[usuario.sub]);

    const onValid = (form)=>{
        const errors = [];
        if (!validateNameProduct(form.nombre)){
            errors['nombre'] = 'El nombre contiene caracteres no permitidos';
        }

        if (!validateDescriptionProduct(form.descripcion)){
            errors['descripcion'] = 'La description contiene caracteres no permitidos';
        }

        if (!validatePrice(form.precio)){
            errors['precio'] = 'El precio solo debe tener numeros';
        }

        if (!validateStock(form.stock)){
            errors['stock'] = 'El stock debe ser un dato numero, tampoco un numero negativo';
        }

        console.log("errores en registrar producto: ",errors);

        return errors ? errors : [];

    }

    const {form,handleChange,error,validation,setForm} = useForm(initialData,onValid);
    const {errorBack, loading,createdProducto} = useCreateProducto();
    const  {loadingUpdate, errorBackUpdate,actualizarProducto} = useUpdateProducto();

    useEffect(() => {
        const inicializarProducto = (product) =>{
            if (product) {
                setForm(
                    {
                        id_usuario: usuario.id_usuario,
                        nombre: product.nombre || '',
                        descripcion: product.descripcion || '',
                        precio: product.precio || 0,
                        stock: product.stock || 0,
                        id_categoria: product.id_categoria || '',
                        estado: product.estado == 1
                    }
                );
                setAction("Editar");
                console.log("inicializando el formulario con el producto: ", product);
            }else {
                setForm(initialData)
            }
        }
        inicializarProducto(productoEditar);
    },[initialData, productoEditar, setForm, usuario.id_usuario]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("errores: ",error);
        if (!validation()){
            return;
        }

        if(productoEditar){

            const dataEnviar = {
                ...form,
                estado: form.estado ? 1 : 0,
                id_producto: productoEditar.id_producto
            }

            console.log("productoEditar: ", dataEnviar);
            const productoActualizado = await actualizarProducto(dataEnviar);

            if(productoActualizado){
                agregarNuevoProducto(productoActualizado);
                setForm(initialData);
            }else {
                console.log("Ocurrio un error al actualizar el producto: ",errorBackUpdate)
            }

        }else {
            const productoCreate = await createdProducto(form);
            if (productoCreate) {
                agregarNuevoProducto(productoCreate);
                setForm(initialData);
            } else {
                console.log("Errores al crear producto: ", errorBack);
            }
        }
    };

    return (
        <div className={" mx-auto w-1/2 p-2 flex justify-center flex-col"}>

            <form onSubmit={handleSubmit} className={"flex justify-center"}>
                <div className={"grid grid-cols-1 gap-4 p-5 h-9/12"}>
                    <div>
                        <label className={"label"} htmlFor={"nombre"}>Nombre del producto</label>
                        <input
                            id="nombre"
                            className="input outline-0"
                            name="nombre"
                            value={form.nombre}
                            onChange={handleChange}
                            required />
                        {error.nombre && <p>{error.nombre}</p>}
                        {errorBack.nombre && <p>{errorBack.nombre}</p>}
                    </div>

                    <div>
                        <label className={"label"} htmlFor={"descripcion"}>Descripción</label>
                        <textarea
                            id="descripcion"
                            name="descripcion"
                            className={"textarea textarea-sm resize-none outline-0"}
                            value={form.descripcion} onChange={handleChange} />
                        {error.descripcion && <p>{error.descripcion}</p>}
                    </div>

                    <div>
                        <label className={"label"} htmlFor={"precio"}>Precio</label>
                        <input className="input outline-0"
                               id="precio"
                               name="precio"
                               type="number"
                               step="0.01"
                               value={form.precio}
                               onChange={handleChange}
                               required />
                        {error.precio && <p>{error.precio}</p>}
                    </div>



                    <div >
                        <label className={"label"} htmlFor={"stock"}>Stock</label>
                        <input name="stock"
                               id="stock"
                               className="input outline-0"
                               type="number"
                               value={form.stock}
                               onChange={handleChange}
                               required />
                        {error.stock && <p>{error.stock}</p>}
                    </div >

                    <div >
                        <label className={"label"} htmlFor={"Categoria"}>Categoría</label>
                        <select className={"select outline-0"}
                                id={"categoria"}
                                name="id_categoria"
                                value={form.id_categoria}
                                onChange={handleChange} required>
                            <option value={""}>Selecione una categoria</option>
                            {listCategorias.map(c => (
                                <option key={c.id_categoria} value={c.id_categoria} >
                                    {c.nombre}
                                </option>
                            ))}
                        </select>
                        {error.id_categoria && <p>{error.id_categoria}</p>}
                    </div>

                    {productoEditar && <div>
                        <label className={"label"}>
                            <input type="checkbox"
                                   name={"estado"} checked={form.estado}
                                   onChange={handleChange}
                                   className="toggle toggle-info"/>
                            Estado
                        </label>
                    </div>}

                    <div >
                        <button
                            type="submit"
                            className={"btn btn-primary"}
                            disabled={loading}
                        >{
                            loading ? <span className="loading loading-spinner loading-xs"></span> :
                                loadingUpdate ? <span className="loading loading-spinner loading-xs"></span> :
                                action}
                        </button>
                    </div>
                </div>

        </form>
        </div>
    );
}
export default RegistrarProducto;