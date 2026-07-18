export class  ValidationError extends Error{
constructor(message){
    super(message);
    this.name='ValidationError';
    this.statusCode=400;
    this.hint='your data is incorrect check it';
    this.isOperational=true
}
};

export class  TimeoutError extends Error{
    constructor(message){
        super(message);
        this.name='TimeeoutError';
        this.statusCode=408;
        this.hint='time is gone';
        this.isOperational=true
    }
    };

    export class  NotFoundError extends Error{
        constructor(message){
            super(message);
            this.name='NotFoundError';
            this.statusCode=400;
            this.hint='your data is empity chech your data';
            this.isOperational=true
        }
        };
