function TablaProductos({data,onGuardar,onEditar,onDelete}) {
    return (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 md:w-[800px] mx-auto">
            <button type={"button"} onClick={()=>onGuardar()} className={"btn btn-primary"}>Agregar Producto</button>
            <table className="table table-xs table-pin-rows table-pin-cols">
                <thead>
                <tr>
                    <th>Item</th>
                    <th>Nombre</th>
                    <th>Descripcion</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Acciones</th>
                </tr>
                </thead>
                <tbody>
                {
                    data.map((producto,index) => (
                        <tr key={producto.id_producto}>
                            <td>{index + 1}</td>
                            <td>{producto.nombre}</td>
                            <td>{producto.descripcion}</td>
                            <td>{producto.precio}</td>
                            <td>{producto.stock}</td>
                            <td className={"flex gap-2 flex-wrap"}>
                                <button type={"button"} onClick={()=>onEditar(producto)}
                                        className={"btn btn-warning btn-sm"}>Editar</button>
                                <button
                                    onClick={()=> onDelete(producto.id_producto)}
                                    type={"button"}
                                    className={"btn btn-error btn-sm"}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))
                }
                </tbody>
            </table>
        </div>
    );

}

export default TablaProductos;