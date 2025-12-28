import { useAppStore } from "../store/useAppStore"
import type { Drink } from "../types"

type DrinkCardProps = {
  drink: Drink
}

export const DrinkCard = ({ drink }: DrinkCardProps) => {
  const selectRecipe = useAppStore((state) => state.selectRecipe)
  return (
    <div className=" shadow-lg">
      <div className="overflow-hidden">
        <img
          src={drink.strDrinkThumb}
          alt={`imagen de ${drink.strDrink}`}
          className="hover:scale-125 transition-transform hover:rotate-2" />
      </div>

      <div
        className="p-5" >
        <h2 className="text-2xl truncate font-black">{drink.strDrink}</h2>
        <button
          type="button"
          className="bg-orange-400 w-full text-white hover:bg-orange-500 mt-5 p-3 font-bold cursor-pointer "
          onClick={() => selectRecipe(drink.idDrink)}
        >
          Ver Receta
        </button>
      </div>

    </div>

  )
}
