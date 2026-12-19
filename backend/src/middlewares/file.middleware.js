// file upload middleware for handling file uploads in the application. It uses the multer library to handle multipart/form-data, which is primarily used for uploading files. The middleware is configured to store uploaded files in a specific directory and to filter the types of files that can be uploaded.
// multer is a middleware for handling multipart/form-data, which is primarily used for uploading files. It makes it easy to handle file uploads in Node.js applications built with Express.
// pdf parser is a library that allows you to extract text content from PDF files. It can be used to read and process PDF documents, making it useful for applications that need to analyze or manipulate PDF data.

//_---------------------------------------------------------------------------------'


const multer = require("multer")


const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 3 * 1024 * 1024 // 3MB
    }
})


module.exports = upload