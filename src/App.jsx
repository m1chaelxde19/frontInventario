import './App.css'
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import DashboardInventario from "./layouts/DashboardInventario.jsx";
import ProductoPage from "./pages/Producto.jsx";
import CategoriaPage from "./pages/Categoria.jsx";
import Logout from "./pages/Logout.jsx";
import {AuthProvider} from "./utils/AuthComponentContext.jsx";
import ProtectRute from "./utils/ProtectRute.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";

function App() {

  return (
    <BrowserRouter>
        <AuthProvider>
            <Routes>
                <Route path="/" element={<Login/>} />
                <Route path="/login" element={<Login/>} />
                <Route path="/register" element={<Register/>} />

                <Route element={<ProtectRute roles={["ADMIN"]}/>}>
                    <Route path={"/dashboard"} element={<DashboardInventario/>}>
                        <Route index element={<Navigate to="productos" replace/>} />
                        <Route path="productos" element={<ProductoPage/>} />
                        <Route path={"categoria"} element={<CategoriaPage/>}/>
                        <Route path={"logout"} element={<Logout/>}/>
                    </Route>
                </Route>

                <Route path={"unauthorized"} element={<Unauthorized/>}></Route>
            </Routes>
        </AuthProvider>
    </BrowserRouter>
  )
}

export default App
