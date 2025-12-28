import { useMemo } from "react"
import { DrinkCard } from "../components/DrinkCard"
import { useAppStore } from "../store/useAppStore"

export default function FavoritesPage () {
  const Favorites = useAppStore((state) => state.Favorites)
  const hasFavorites = useMemo(() => Favorites.length, [Favorites])
  return (
    <>
      <p className="font-extrabold text-4xl p-5 uppercase">Favoritos</p>
      {
        hasFavorites ?

          (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-10 m-10">
              {
                Favorites.map(drink => (
                  <DrinkCard key={drink.idDrink} drink={drink} />
                ))
              }
            </div>


          ) 
          :
          (
            <p className="text-center text-2xl">Aquí se mostraran los favoritos</p>
          )


      }

    </>

  )
}
