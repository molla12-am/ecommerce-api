 function validateProductSchema(obj){

    const errors=[];

    if(typeof obj.title!=='string'|| obj.title.length===0|| obj.title.trim()===''){
        return errors.push('titles must be non empity string');
    }

    if(typeof obj.priceUSD!=='number'|| obj.priceUSD.length===0){
        return errors.push('the number must be non empity number');
    };

    if(! Array.isArray( obj.features) || obj.features!=='string'|| obj.features.length===0|| obj.features.trim()===''){
        return errors.push('features must be non empity array of string string');
    };


    if(typeof obj.isStockAvailable!=='boolean'){
        return errors.push('the boolean must be rue or false');
    };

return {
    valid:errors.length === 0,
    errors,
}

};


export default validateProductSchema;