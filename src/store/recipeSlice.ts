import type { StateCreator } from "zustand"
import { getCategories, getRecipes, getRecipesById } from "../services/RecipeService"
import type { Categories, Drink, Recipe, Result, SearchFilter, } from "../types"
import type { FavoriteSliceType } from "./favoriteRecipeSlice"


export type RecipesSliceType = {
    categories: Categories
    Drinks: Result
    SelectedRecipe: Recipe
    Modal: boolean
    fetchCategories: () => Promise<void>
    searchRecipes: (searchFilter: SearchFilter) => Promise<void>
    selectRecipe: (id: Drink['idDrink']) => Promise<void>
    closeModal : () => void
}

export const createRecipesSlice: StateCreator<RecipesSliceType & FavoriteSliceType, [], [], RecipesSliceType> = (set) => ({
    categories: {
        drinks: []
    },
    Drinks: [],
    SelectedRecipe: {} as Recipe,
    Modal: false,
    fetchCategories: async () => {
        const categories = await getCategories()
        set({
            categories
        })
    }
    ,
    searchRecipes: async (searchFilter) => {
        const Drinks = await getRecipes(searchFilter)
        set({
            Drinks
        })
    },
    selectRecipe: async (id) => {
        const SelectedRecipe = await getRecipesById(id)
        set({
            SelectedRecipe,
            Modal: true,
        })

    },
    closeModal : () => {
        set({
            SelectedRecipe: {} as Recipe,
            Modal: false,
        })
    }
})
