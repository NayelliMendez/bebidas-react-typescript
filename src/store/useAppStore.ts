import { create } from "zustand";
import { createRecipesSlice, type RecipesSliceType } from "./recipeSlice";
import { devtools } from "zustand/middleware";
import {createFavoriteSlice, type FavoriteSliceType} from "./favoriteRecipeSlice";
import { createNotificationSlice, type NotificationSliceType } from "./NotificationSlice";
import { createAISlice, type AISlice } from "./aiSlice";


export const useAppStore = create<RecipesSliceType & FavoriteSliceType & NotificationSliceType & AISlice>()(devtools((...a) => ({
    ...createRecipesSlice(...a),
    ...createFavoriteSlice(...a),
    ...createNotificationSlice(...a),
    ...createAISlice(...a)
})))

