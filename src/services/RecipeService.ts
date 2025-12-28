import axios from "axios"
import { CategoriesAPIResponseSchema, RecipeAPIResponseSchema, ResultSchema,  } from "../utils/recipes-schema"
import type { Drink, SearchFilter } from "../types"


export async function getCategories() {
    const url = 'https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list'
    const { data } = await axios(url)
    const result = CategoriesAPIResponseSchema.safeParse(data)
    if (result.success) {
        return result.data
    }

}
 export async function getRecipes(searchFilter: SearchFilter) {
    const url = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=${searchFilter.category}&i=${searchFilter.ingredient}`
    const { data } = await axios(url)
     const result = ResultSchema.safeParse(data.drinks)
     if(result.success){
        return result.data
     }
 }

 export async function getRecipesById(id: Drink['idDrink']) {
    const url = `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
    const {data} = await axios(url)
    const result =  RecipeAPIResponseSchema.safeParse(data.drinks[0])
   if(result.success){
    return result.data
   }
    
 }
 