const app = require('./src/app')
const dbConnection = require('./src/db/db')
dbConnection()
app.listen(3000,()=>{
console.log('server is listening in port 3000')
})