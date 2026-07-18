import { error } from "node:console";

export class ValidationError extends Error{
    constructor(message){
        Super(message);
        this.name='validationError';
        this.statusCode=400;
        this.hint='check your input'
    }
};


export class TimeoutError extends Error{
    constructor(message){
        super(message);
        this.name='TimeoutError';
        this.statusCode=408;
        this. hint="time out";
    }
};

export class NotFoundError extends Error{
    constructor(message){
        super(message);
        this.name='NotFoundError';
        this.statusCode=404;
        this.hint="you send no data";
    }
};