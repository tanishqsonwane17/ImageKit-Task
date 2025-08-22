const express = require('express')
const app = express()
const multer= require('multer')
const postModel = require('./models/post.model')
const uploadImage = require('./services/storag.service')
const upload = multer({storage:multer.memoryStorage()})
app.use(express.json())
app.post('/posts',upload.single('image'), async (req,res)=>{
    const file = req.file
    const {caption} = req.body
     const url = await uploadImage(file)
    const post =  await postModel.create({
      image:url.url,
      caption
    })
    res.send('post added successfully')
})

module.exports = app