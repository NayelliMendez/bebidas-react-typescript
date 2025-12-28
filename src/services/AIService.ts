//intalar npm install ai
import { streamText } from "ai";
import { openrouter } from "../lib/ai";

export default {
    async generateRecipe(prompt: string) {
        const result = streamText({
            model: openrouter('meta-llama/llama-3.3-70b-instruct:free'),
            prompt,
            //system sirve para darle personalidad a la IA
            system: 'Eres un bartender experto en bebidas sin alcohol',
            //la temperature se usa en una escala y entre menos sea la escala se toma la precion del mensaje
            temperature: 1
        })
        //para retornarlo
        return result.textStream
    }
}