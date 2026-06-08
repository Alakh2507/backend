import express from 'express'
import cors from 'cors'

import dbconnetion from './config/db.js'
import userModel from './Model/useModel.js'

const app = express()
const port = process.env.PORT || 3000

//dbconnetion
dbconnetion()

//middleware
app.use(cors())
app.use(express.json())


app.post('/userdata', async (req, res) => {
    const { firstName, lastName } = req.body
    console.log(firstName, lastName)
    let fullName = firstName + lastName
    res.json({ message: true, fullName })

    await userModel.create({
        fullName,
        email: "alakh@gmail.com"
    })

})

app.get('/application/:id', (req, res) => {
    const { id } = req.params
    console.log(id)
    res.send("data received")
})

app.get('/', (req, res) => {

    res.send("Server running ")
})


app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})



