import type { StateCreator } from "zustand"
import type { Recipe } from "../types"
import { createRecipesSlice, type RecipesSliceType } from "./recipeSlice"
import { createNotificationSlice, type NotificationSliceType } from "./NotificationSlice"


export type FavoriteSliceType = {
    Favorites: Recipe[]
    handleClickFavorite: (recipe: Recipe) => void
    favoriteExist: (id: Recipe['idDrink']) => boolean
    loadFromStorage: () => void
}

export const createFavoriteSlice: StateCreator<FavoriteSliceType & RecipesSliceType & NotificationSliceType, [], [], FavoriteSliceType> = (set, get, api) => ({
    Favorites: [],
    handleClickFavorite: (recipe) => {
        if (get().favoriteExist(recipe.idDrink)) {
            set((state) => ({
                Favorites: state.Favorites.filter(favorite => favorite.idDrink !== recipe.idDrink)

            }))
            createNotificationSlice(set, get, api).showNotification({'error': true, 'text': 'Eliminado de Favoritos'})
        }
        else {
            set((state) => ({
                Favorites: [...state.Favorites, recipe]
            }))
            createNotificationSlice(set, get, api).showNotification({'error': false, 'text': 'Agregado a Favoritos'})

        }
        createRecipesSlice(set, get, api).closeModal()
        localStorage.setItem('Favorites', JSON.stringify(get().Favorites))
       
    },
    favoriteExist: (id) => {
        return get().Favorites.some(favorite => favorite.idDrink === id)
    },
    loadFromStorage: () => {
        const storedFavorites = localStorage.getItem('Favorites')
        if (storedFavorites) {
            set({
                Favorites: JSON.parse(storedFavorites)
            })
        }
    }
})