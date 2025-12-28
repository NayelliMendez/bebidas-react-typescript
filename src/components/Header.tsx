import { useEffect, useMemo, useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { useAppStore } from "../store/useAppStore"

export const Header = () => {

    //useLocation sirve para saber en que pagina te encuentras, extraes el pathname para comprobar

    const { pathname } = useLocation()
    const islocation = useMemo(() => pathname === '/', [pathname])
    const [searchFilters, setSearchFilters] = useState({
        ingredient: '',
        category: ''
    })

    const fetchCategories = useAppStore((state) => state.fetchCategories)
    const categories = useAppStore((state) => state.categories.drinks)
    const searchRecipes = useAppStore((state) => state.searchRecipes)
    const showNotification = useAppStore((state) => state.showNotification)
    useEffect(() => {
        fetchCategories()
    }, [fetchCategories])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
        setSearchFilters({
            ...searchFilters,
            [e.target.name]: e.target.value
        })

    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault()
            if(Object.values(searchFilters).includes('')){
                showNotification ( { 'text': 'todos los campos son obligatorios', 'error': true})
                return
            }
            searchRecipes(searchFilters)

    }
    return (

        <header className={islocation ? 'bg-cover bg-center' : 'bg-blue-950'}
            style={islocation ? { backgroundImage: 'url("/bg.jpg")' } : {}}
        >
            <div className=" mx-auto px-15 py-16">
                <div className="flex justify-between items-center ">
                    <div >
                        <img className="w-32" src="./public/logo.svg" alt="logotipo" />

                    </div>
                    <nav className="flex gap-3 ">
                        <NavLink
                            to='/'
                            className={({ isActive }) => isActive ? 'text-orange-400 uppercase font-bold' : 'text-white uppercase font-bold'} >
                            Inicio
                        </NavLink>
                        <NavLink
                            to='/favorites'
                            className={({ isActive }) => isActive ? 'text-orange-400 uppercase font-bold' : 'text-white uppercase font-bold'} >
                            Favoritos
                        </NavLink>
                        <NavLink
                            to='/generate'
                            className={({ isActive }) => isActive ? 'text-orange-400 uppercase font-bold' : 'text-white uppercase font-bold'} >
                            Generar con IA
                        </NavLink>
                    </nav>
                </div>
                {
                    islocation && (

                        <form className='md:w-1/2 2xl:w-1/3 my-30 bg-orange-400 p-4 rounded-md' 
                        onSubmit={handleSubmit}>
                            <div className="space-y-4">
                                <label
                                    htmlFor="ingredient"
                                    className="text-white uppercase font-extrabold text-l"
                                >
                                    Nombre o ingredientes
                                </label>
                                <input
                                    className="bg-white py-2 w-full rounded-md text-xs my-4 outline-none shadow"
                                    name="ingredient"
                                    id="ingredient"
                                    type="text"
                                    onChange={handleChange}
                                    placeholder="Nombre o ingrediente. Ej. Vodka, tequila "
                                    value={searchFilters.ingredient}/>
                            </div>
                            <div className="space-y-4">
                                <label
                                    htmlFor="category"
                                    className="text-white uppercase font-extrabold text-l"
                                >
                                    Categoría
                                </label>
                                <select
                                    name="category"
                                    id="category"
                                    onChange={handleChange}
                                    value={searchFilters.category}
                                    className="bg-white py-2 w-full rounded-md text-xs my-4 outline-none shadow">
                                    <option value="">--Seleccione--</option>
                                    {
                                        categories.map(drink => (
                                            <option value={drink.strCategory} key={drink.strCategory}>{drink.strCategory}</option>
                                        ))
                                    }

                                </select>
                            </div>
                            <input
                                type="Submit"
                                defaultValue='Buscar recetas'
                                className="bg-orange-800 text-white uppercase font-extrabold py-1.5 w-full rounded-md text-xs cursor-pointer hover:bg-orange-900"
                            />

                        </form>

                    )
                }

            </div>
        </header>

    )
}
