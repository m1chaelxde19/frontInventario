import {useAllProductos} from "../hooks/useGetProducto.jsx";
import TablaProductos from "../components/TablaProductos.jsx";
import RegistrarProducto from "../components/RegistrarProducto.jsx";
import {useCallback, useEffect, useState} from "react";
import {useDeleteProduct} from "../hooks/useDeleteProduct.jsx";
import {useFilterProducto} from "../hooks/useFilterProducto.jsx";
import Modal from "../components/Modals/Modal.jsx";

function ProductoPage(){
    const [listProductos, setListProductos] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const {deleteProducto, errorsBackend} = useDeleteProduct();
    const [estadoProducto, setEstadoProducto] = useState(1);
    const {error, loading,productos} = useAllProductos(estadoProducto);
    const {errorByName, buscarProductoByName} = useFilterProducto();
    const [searchName, setSearchName] = useState("");

    const registrarNuevoProducto = (productoNuevo) =>{
        setListProductos(
            (prev) =>
                prev.map((p) => p.id_producto === productoNuevo.id_producto ? productoNuevo : p)
        );
    }

    const buscarNombreProduct = useCallback(async (name) =>{
        const response = await buscarProductoByName(name)
        if(!response || response.length === 0){
            setListProductos([])
            return;
        }
        setListProductos(response);
        console.log("Contenido encontrado: ",response);
    },[buscarProductoByName]);

    useEffect(()=>{
        const delayDebounce = setTimeout(()=>{
            if (searchName.trim().length > 0){
                buscarNombreProduct(searchName);
            }else{
                setListProductos(productos || []);
            }
        },300)
        return () => clearTimeout(delayDebounce);
    },[searchName,buscarNombreProduct,productos]);

    const onEditar =(product) => {
        setOpenModal(true);
        if (productoSeleccionado) {
            setProductoSeleccionado(null);
            setProductoSeleccionado(product);
        }else{
            setProductoSeleccionado(product);
        }

    }

    const onGuardar = () =>{
        setOpenModal(true);
        setProductoSeleccionado(null);
    }

    const onDelete = (id) => {
        const respuesta = confirm("¿Esta seguro de eliminar el producto?");
        if (respuesta) {
            deletePro(id);
        }
    }

    const deletePro = async (id) => {
        const response = await deleteProducto(id);
        if (response){

            setListProductos((prev) =>
                prev.filter((p) => p.id_producto !== id)
            )

            alert("El producto fue eliminado");
        }else{
            alert("No se pudo eliminar el producto");
            console.log(errorsBackend);
        }
    }

    const selecionFiltrado = (e) =>{
       setEstadoProducto((e.target.value));
    }



    return (
        <>
            <h1 className={"text-xl font-medium text-center my-3"}>Producto page</h1>
            <p>{loading ? 'Cargando' : ''}</p>
            <p className={"text-center"}>{error ? error: ''}</p>

            <section className={"flex mx-auto  w-4/5 justify-center items-center py-2 gap-2"}>
                <div className={"flex flex-col"}>
                    <label htmlFor={"seleccion"} className={"label"}>Selecciona una opcion</label>
                    <select id={"seleccion"}
                            className={"select outline-0"}
                            onChange={selecionFiltrado}
                    >
                        <option value="" disabled>Selecciona una opcion</option>
                        <option value="1">Activos</option>
                        <option value="0">Inactivos</option>
                    </select>
                </div>
                <div>
                    <div className={"join"}>
                        <div>
                            <label className={"input join-item outline-0 "}>
                                <i className="bi bi-search"></i>
                                <input type="search" id={"buscar"}
                                           placeholder="Buscar por nombre"
                                       onChange={(e)=>setSearchName(e.target.value)}
                                           required
                                />
                            </label>
                        </div>
                    </div>
                </div>
            </section>

            {errorByName && <p className="text-red-500">{errorByName}</p>}
            {productos.length > 0 && <TablaProductos
                data={listProductos}
                onGuardar={onGuardar}
                onEditar ={onEditar}
                onDelete ={onDelete}
            />}

            <Modal isOpen={openModal} title={productoSeleccionado ? 'Editar Producto' : 'Registrar Producto'} close={()=>setOpenModal(false)}>
                <RegistrarProducto
                    agregarNuevoProducto={registrarNuevoProducto}
                    productoEditar={productoSeleccionado}
                />
            </Modal>
        </>
    )
}

export default ProductoPage;