const mongoose =require('mongoose')
const postModel = mongoose.Schema({
    image:String,
    caption:String
})
module.exports = mongoose.model('posts',postModel)