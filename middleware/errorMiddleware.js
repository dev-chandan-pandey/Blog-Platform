
const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;   
    console.error(err.stack);
    res.status(statusCode).json({ 
        message: err.message||'internal server error',
        success:false
     });
}   

module.exports = errorHandler;