import {Link, Outlet} from "react-router-dom";

function DashboardInventario() {
    return(
        <>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl">Inventario</a>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-1">
                        <li>
                            <Link to={"productos"}>Productos</Link>
                        </li>
                        <li><Link to={"categoria"}>Categoria</Link></li>
                        <li><Link to={"logout"}>Cerrar Sesión</Link></li>
                    </ul>
                </div>
            </div>

            <div>
                <Outlet/>
            </div>
        </>
    )
}

export default DashboardInventario;