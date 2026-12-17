const { GoogleGenAI } = require("@google/genai");

const { z } = require("zod")
const { zodToJsonSchema } = require("zod-to-json-schema")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

// const ans = async ()=>{
// const response = await ai.models.generateContent({
//   model: 'gemini-3.5-flash-lite',
//   contents: 'about  in 100 words',
// });
// console.log(response.text)

// }





module.exports = ans;



