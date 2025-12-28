import type { z } from "zod";
import { CategoriesAPIResponseSchema,  DrinkSchema,  RecipeAPIResponseSchema,  ResultSchema,  SearchFilterSchema } from "../utils/recipes-schema";

 export type Categories = z.infer<typeof CategoriesAPIResponseSchema>
 export type SearchFilter = z.infer<typeof SearchFilterSchema>
export type Result = z.infer<typeof ResultSchema>
export type Drink = z.infer<typeof DrinkSchema>
export type Recipe =z.infer<typeof RecipeAPIResponseSchema >