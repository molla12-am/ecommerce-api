import express from 'express';
import { pipeline } from 'node:stream/promises';
import { createReadStream,createWriteStream } from 'node:fs';
import zlib from 'node:zlib';
import privacyFilterTransform from './privacy-filter.js';
import split2 from 'split2';
import busboy from 'busboy';
import { EventEmitter } from 'events';
import { NotFoundError,TimeoutError, ValidationError } from './error.handle.js';
import {structureAiStream,getAiStream ,ai}  from './aiservice.js';
import conversation from './chathistorySchema.js';
import registerUserRouter from '../../db-project/src/routes/userRoutes/register.user.routes.js';

import validateProductSchema from './validateProductSchema.js';

import app from './server.js';



EventEmitter.defaultMaxListeners = 20;





app.post('/file-backup', async (req,res)=> {

    const ac= new AbortController();

    const {signal}=ac;

    req.on("close",()=>{
        console.log("the user cancelled the request");
       ()=>ac.abort();
       
    })

    try {
        console.log("pipline start zipping");

       await pipeline(
        req,
             zlib.createGzip(),
             createWriteStream('new.gz'),
             {signal}
        );
        
        res.status(200).json({
            message:"sucessfully uploaded"
        })

        
    } catch (error) {
        console.error("the app failed", error);
        res.status(500).json({
            message:"internal server error"
        })
    }

  
  

});



app.get('/download-backup-file', async (req,res)=> {

    const ac= new AbortController();

    const {signal}=ac;

    req.on("close",()=>{
        console.log("the user cancelled the request");
       ()=>ac.abort();
       
    })

    try {
        console.log("pipline start unzipping");

       await pipeline(
        createReadStream('new.gz'),
             zlib.createGunzip(),
             res,
             {signal}
        );
        
       
      console.log("sucessfully uploaded")     
    

        
    } catch (error) {
        console.error("the app failed", error);
        res.status(500).json({
            message:"internal server error"
        })
    }

  
  

});


app.post('/secure-filter', async (req,res)=> {

res.setHeader('Content-Type','text/plain');
  
    const ac= new AbortController();

    const {signal}=ac;
    app.on('close',()=>{
        ac.abort();
    })


    try {
       await pipeline(
        req,
        split2(),
        privacyFilterTransform,
             res,
             {signal}
        );
            
      console.log(" sensetive sucessfully sanitized")     
       
    } catch (error) {
        console.error("the sensetization  failed", error);

        if(!res.headersSent){
            res.status(500).json({
                message:"internal server error"
            })
        }else{
            console.log("internal server error");
            res.destroy();
        }
        
    }
  

});




const fetchingProfile=(signal)=>new Promise((resolve,reject)=>{

    const delay=Math.random()*300;
    const timerId=setTimeout(()=>{
        resolve({userName:"molla",id:3045})
    },delay);

    signal?.addEventListener('abort',()=>{
        clearTimeout(timerId);
        reject(new DOMException('profile aborted ', 'AbortError'))
    })

});


const fetchingSearch=(signal)=>new Promise((resolve,reject)=>{

    const delay=Math.random()*300;
    const timerId=setTimeout(()=>{
        resolve({dollar:123,EUR:3045})
    },delay);

    signal?.addEventListener('abort',()=>{
        clearTimeout(timerId);
        reject(new DOMException('search aborted ', 'AbortError'))
    })

});


const fetchingdatabase=(signal)=>new Promise((resolve,reject)=>{

    const delay=Math.random()*300;
    const timerId=setTimeout(()=>{
        resolve({mongoName:"muller",DBuri:'djfjjrkejfh'})
    },delay);

    signal?.addEventListener('abort',()=>{
        clearTimeout(timerId);
        reject(new DOMException('profile aborted ', 'AbortError'))
    })

});




app.get('/concurnt-api',async(req,res)=>{

const globalAborter=new AbortController();

const {signal}=globalAborter;

const timerId=setTimeout(()=>{
    globalAborter.abort();
    signal?.removeEventListener('abort',()=>{
        console.log('sucessfuly removed abotrt event listener');
    });
},2000);


try {
    
    const [search,profile,database]= await Promise.all([
        fetchingSearch(signal),fetchingProfile(signal),fetchingdatabase(signal)
    ]);

    clearTimeout(timerId);

    res.status(200).json({
        source:"parallel orchestration",
       data:{profile,search,database}
    })


} catch (error) {
    clearTimeout(timerId);

    if(error.name==='AbortError'){
     return  res.status(500).json({
            message:'gate time out'
        });
    }

    res.status(500).json({
        message:"some piplines are failed",error
    });
}


})



app.post('/multi-part-streaminng', async(req,res,next)=>{


    const ac=new AbortController();
    const {signal}=ac;
    req.on('close',()=>{ac.abort()});

     // Guard: reject non-multipart requests early
     if (!req.headers['content-type']?.includes('multipart/form-data')) {
        return next(new ValidationError("Request must be multipart/form-data") );
    }

const bb = busboy({headers:req.headers});
res.setHeader('Content-Type','text/plain');
res.setHeader('Transfer-Encoding','chunked');
//res.setHeader('Transfer-Encoding','utf8');

let fileProcessed=false;
 
    bb.on('file', async (name,fileStream,info)=>{

        fileProcessed=true;
try {

        await pipeline(
   fileStream,
    split2(),
    privacyFilterTransform,
    res,
    {signal}
        )

} catch (error) {
    if(error.name==='AbortError'){
       return next(new TimeoutError('time is out'));
    }
    next(error);
    
}});

bb.on('finish',()=>{
    if(!fileProcessed){
       return next(new NotFoundError('data not found'))

        }

});

req.pipe(bb);

})



//my first Ai connection 

app.post('/ask-ai', async(req,res,next)=>{

//tell the client what data should expect

res.setHeader('Content-type','text/plain');
res.setHeader('Transfer-Encoding','chunked');

//set abbort error if the client accidentaly cancel the stream to prvent background memory loss

const ac= new AbortController();
const {signal}=ac;
res.on('close',()=>{
    console.log('Client disconnected from response stream. Aborting AI request.');
    ac.abort();
});


//try our live streaming

try {
  
    console.log('start chatting with gemini');
await pipeline(
req,
split2(),
getAiStream,
res

);

console.log('sucessfully stramed');

} catch (error) {
    console.log('streaming error found!');
    console.error('🔥 THE REAL PIPELINE ERROR IS:', error); // 💡 Add this temporarily!
    
    // If headers are already sent, we cannot send a clean JSON error response.
    // We must gracefully end the connection instead of letting it violently crash.
    if (!res.headersSent) {
        return next(error);
    } else {
        res.write(`\n[Streaming Error]: ${error.message}`);
        res.end();
    }

}
});


// get sructured data with strict validation from ai

app.post('/get-product', async(req,res,next)=>{

try {
    
    const ac= new AbortController();

    const { signal}=ac;
    res.on('close',()=>{
        ac.abort();
    })

const {description}=req.body;
await structureAiStream(description,res);

} catch (error) {
    if(error.name==='AbortError'){
        console.error('abbort error',error.message);
        return res.status(404).json({
            message:'cancelled the requist'
        });
    }

    next(error);
}
   





});



// 

app.post('/chat', async(req,res,next)=>{

    
    const {userId,message}=req.body;
    const systemInstruction=` review the past chat history and ansewr the current chat of the user
    rules:
    1. do not answer w ithout review the pastChatHistory 
    2. if there is no pastChatHistory, reasearch from different source and answer the most accurate for the user
    
    `.trim();

    //tell the browser what types of data should it expected
    res.setHeader('Content-type','text/plain');
    res.setHeader('Transfer-Encoding','chunked');

    //create abort controller if the user cancel the request or exit
    const ac= new AbortController();
    const {signal}=ac;

    res.on('close',()=>{
        ac.abort();
    });


    try {
        // the variable start with capital c and the model start with  lowercase c
        let Conversation= await conversation.findOne({userId:userId.trim()}).lean();
       

        let newDoc;
        if(!Conversation){
         newDoc= await conversation.create({userId:userId.trim(),messages:[]});
         Conversation=newDoc.toObject();
        };

       



        let pastHistory=Conversation.messages;

        const MAX_CHAT_History=6;

        if(pastHistory.length>MAX_CHAT_History){

            pastHistory=pastHistory.slice(-MAX_CHAT_History);
        }
        
        const chat= ai.chats.create({
            model:'gemini-2.5-flash',
            history: pastHistory,
            config:{
                systemInstruction,
                maxOutputTokens:1500
            }
        
        });
    
    const result= await chat.sendMessageStream({message:message.trim()});
    
    let fullModelReply=''; // accumulate responses dor mongodb later use to save
    for await (const chunk of result){
    const chunkText=chunk.text;
        fullModelReply+=chunkText;
    
     res.write(chunkText);// return immediate response to the client
    }
    
    res.end();
        
    // add new chat messages

await conversation.updateOne({
    userId:userId.trim()
},
{
    $push:{
        messages:{
            $each:[
                {role:'user',parts:[{text:message.trim()}]},
                {role:'model',parts:[{text:fullModelReply.trim()}]}
            ]
        }
    }
}
);

        
    } catch (error) {
        console.error('error found',error.message);
        next(error);
    }

});


// create user register app middleware

app.use('/register',registerUserRouter);



//global error handler

app.use((err,req,res,next)=>{


// to check if the response is already sent
    if(res.headersSent){
        return next(err);
    };

    //check if the error is abort error
    if(err.name==='AbortError'){

        return res.status(400).json({
            message:'the request is cancelled'
        });
    }

// check if there is operational error
if(err instanceof ValidationError || err instanceof TimeoutError||err instanceof NotFoundError){
 return   res.status(err.statusCode).json({
        err:err.name,
        message:err.message,
        hint:err.hint
    })
};


// catch programmer error
console.error('internal system error:', err);

 return res.status(500).json({
 error:'internal server error',
 message:"log again or check your internate connnection",
    hint:'internal server erro',

});

});

// to take control unhaneled / not catch errors
process.on('unhandledRejection',(reason)=>{
    console.error('unhandeled rejection',reason)
});





