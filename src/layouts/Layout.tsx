import { Outlet } from "react-router-dom"
import { Header } from "../components/Header"
import Modal from "../components/Modal"
import { useEffect } from "react"
import { useAppStore } from "../store/useAppStore"
import Notification from "../components/Notification"

//El outlet sirve para que se agregue lo que hay en cada pagina a la cual se naveja, se agrega el layout en las rutas
export const Layout = () => {
const loadFromStorage = useAppStore((state) => state.loadFromStorage)
 
useEffect(() => {
loadFromStorage()  
}, [loadFromStorage])


    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Modal />
            <Notification/>
        </>
    )
}
