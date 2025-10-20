class ApiError extends Error{
    constructor(statusCode,message='something went wrong',errors = [],data){
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.success = statusCode<400;
        this.errors = errors;
        this.data = data;
        Error.captureStackTrace(this,ApiError);
    }
}

export {ApiError};