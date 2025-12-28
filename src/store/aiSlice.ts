import type { StateCreator } from 'zustand'
import AIService from '../services/AIService'

export type AISlice = {
    recipe: string
    generateRecipe: (prompt: string) => Promise<void>
    isGenerating: boolean
}

export const createAISlice: StateCreator<AISlice, [], [], AISlice> = (set) => ({
    recipe: '',
    isGenerating: false,
    generateRecipe: async (prompt) => {
        set({
            recipe: '',
            isGenerating: true
        })
        const data = await AIService.generateRecipe(prompt)
        // el for es para que espere mientras haya mas textPart en data ya que la respuesta es AsyncIterableStream 
        for await (const textPart of data) {
            //se toma el state para irlo escribiendo mientras se va agregando mas textPart
            set((state => ({
                recipe: state.recipe + textPart
            })))
        }
        set({
            isGenerating: false
        })
    }
})