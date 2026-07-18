import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';

import validateProductSchema from "./validateProductSchema.js";
import  chat from './chathistorySchema.js'
import { timeStamp } from "node:console";

dotenv.config({
    path:'./.env'
});

const ai=new GoogleGenAI({apiKey:process.env.APIKEY});

console.log(`apikey:${process.env.APIKEY}`);

 async function* getAiStream(userPrompt) {

    let gatherInput='';
    let cleanData=null;
for await(const chunk of userPrompt){
    const line =chunk.toString().trim();
    gatherInput+=chunk;
     cleanData=gatherInput.toString().trim();
    if(!cleanData) return;

};

try {

    const responseStream=await ai.models.generateContentStream({
        model:'gemini-2.5-flash',
        contents:[cleanData]
        
            });
        
            for await( const responseChunk of responseStream){
        if(responseChunk.text){
            yield responseChunk.text;
        }}


} catch (error) {
    
    console.error('failed to connect to ai',error);
    throw error
}
    

  
};


   async function structureAiStream(description,res) {


    const systemInstruction = ` 
You are a strict catalog data modeler. Your sole purpose is to transform product descriptions into structured catalog entries.

RULES — follow them without exception:
1. Respond with ONLY a valid JSON object. No markdown, no code fences, no prose, no explanation.
2. The JSON must match this exact shape:
   {
     "title": "<concise product name as a String>",
     "priceUSD": <estimated retail price as a Number, no quotes>,
     "features": ["<feature 1>", "<feature 2>", ...],
     "isStockAvailable": <true or false as a Boolean, no quotes>
   }
3. Do NOT include extra keys, comments, or any text outside the JSON object.
4. Estimate a realistic retail price in USD based on the product category.
5. Extract or infer 3–6 meaningful features from the description.
6. Set isStockAvailable to true unless the description implies discontinued or unavailable.
`.trim();



try {
    const result= await ai.models.generateContent(
        {
            model:'gemini-2.5-flash',
           contents: description,
           config:{
            systemInstruction

           }
});

    const rawText= result.text.trim();


    const cleanedData = rawText
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

        let parsed;

        try {
           parsed= JSON.parse(cleanedData);
        } catch (error) {
           console.error('the out put is non parsable', error.message) ;
           return res.status(202).json({
            message:'the out put is non parsable',
            cleanedData
           })
        };


        const {valid,errors}=validateProductSchema(parsed);
        if(!valid){

            console.warn('validation error',errors)
            return res.status(209).json({
                message:'there is validation error',
                parsed
            })
        }
            



            return res.status(200).json({
                message:'succed',
                parsed
            })

} catch (error) {
    
    if(res.headersSent){
        console.error('res already sent ', error.message);
      return res.destroy();
    }
    console.error('AI API connection failed',error.message);
    return res.status(500).json({
        message:'internal server error'
    })
}
    
  
};




export {structureAiStream,getAiStream, ai };