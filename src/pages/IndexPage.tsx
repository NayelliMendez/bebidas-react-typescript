import { useMemo } from "react"
import { useAppStore } from "../store/useAppStore"
import { DrinkCard } from "../components/DrinkCard"

export default function IndexPage () {
  const Drinks = useAppStore(state => state.Drinks)
  const hasDrinck = useMemo(() => Drinks.length, [Drinks])

  return (
   <div className="m-20">
    <p className="font-extrabold text-4xl py-16 px-5 uppercase">Recetas</p>
    {
      hasDrinck?
       (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 mx-10 ">

    {
      Drinks.map(drink => (
        <DrinkCard  key={drink.idDrink} drink={drink}/>
      )
      )
    }
        </div>
        

       )
      :
      <p className="text-2xl text-center ">No hay recetas aun, llena el formulario para buscar tus recetas..</p>
    }
   </div>
  )
}
