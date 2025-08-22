const mongoose = require('mongoose')
function dbConnection(){
    mongoose.connect('mongodb://0.0.0.0/dummy').then(()=>{
    console.log('connected to db')
}).catch((err)=>{
    console.log(err)
})
}
module.exports = dbConnection