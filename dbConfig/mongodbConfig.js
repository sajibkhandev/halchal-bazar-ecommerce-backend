const mongoose = require('mongoose');

const mongodbConfig=()=>{
    mongoose.connect(`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.3bx0103.mongodb.net/${process.env.DB_NAME}?compressors=zlib`)
      .then(() => console.log('Database Connected!'));

}
module.exports= mongodbConfig


// mongodb+srv://node2604:GwJxnHu5gFPH9JIi@cluster0.3bx0103.mongodb.net/node2604?compressors=zlib