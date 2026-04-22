class AppError extends Error {
    constructor(massage, statusCode){
        super(massage);
        this.statusCode = statusCode;
        this.isOperational = true;
    }
}

export default AppError;