class expressError extends Error{
    constructor(statusCode,msg){
        this.statusCode=statusCode;
        this.message=msg;
    }
}

