import express from 'express';
import { Router } from 'express';
import job from '../../schema/webhook.schema.js';
import crypto from 'crypto';
const airouter=Router();

airouter.post('/ai-background-trigger',async(req,res,next)=>{

    try {

        
        const jobId='ejdJJSI3I4Kdjw';
        await job.create({
            jobId:jobId,
            status:'pending'
        });
    
        console.log('your job is accepted');
        //start asynchrnous  code that fire after 5 
            
            setTimeout( async()=>{
    
                try {
                   
                    console.log('ai engine finished the long run process');


                    const payloadBody = {
                        jobId: jobId,
                        status: 'completed',
                        updatedAt: new Date().toISOString(), // FIX: Invoked date string generation
                        resultData: {
                            aiSummary: 'this is the completed long run file execution of ai'
                        }
                    };

                    await fetch('http://localhost:4000/webhook/ai-callback',{
                
                        method:'POST',
                       headers:{ 'Content-Type':'application/json'},
                        body:JSON.stringify( payloadBody)
                
                    });
    
                } catch (TimeoutError) {
                    console.log('ai background fire webhook failure',TimeoutError.message);
                   
                }
    
            },20000);
    
    
    
             console.log('the job is accepted');
    
            return res.status(200).json({
                message:'your job is accepted you can do your work until the result come',
                jobId
            });    

    } catch (error) {
        console.error('ai background trigger failed',error.message);
        next(error);
        
    }

});




airouter.post('/webhook/ai-callback',async(req,res,next)=>{

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "Payload processing failure. Incoming request body is undefined or unparsed."
        });
    }

const {jobId,status,resultData,updatedAt}=req.body;


try {
    
    const  finishedJob= await job.findOne({jobId:jobId});

    if(!finishedJob){
        console.log('not found error');
    
        return res.status(400).json({
            message:'the job is not found'
        });
    
    
    };
    
    if(finishedJob.status==='completed'){
        console.log('webhook dyplication found and cleaned up');
        return res.status(200).json({
            message:'webhook duplication found and successfully cleaned up '
        });
    }
    
    //enginerring twist identoptency guard
    
     finishedJob.status=status;
     finishedJob.resultData=resultData;
     finishedJob.updatedAt=updatedAt;
    
    await finishedJob.save();

    console.log('your job is successfully finished');
    return res.status(200).json({
        message:'your job is successfully finished',
        finishedJob
    });
    
} catch (error) {
    console.log('job processing failed',error.message);
    next(error);

}




});

export default airouter;
