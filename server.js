// imports
const express = require("express") //importing express package
const app = express() // creates a express application
require("dotenv").config() // allows us to use the .env variables
const mongoose = require("mongoose") // importing mongoose
const morgan = require("morgan")
const methodOverride = require("method-override")
const Plant = require('./models/plant')





// Middleware
app.use(express.static('public')); //all static files are in the public folder
app.use(express.urlencoded({ extended: false })); // this will allow us to see the data being sent in the POST or PUT
app.use(methodOverride("_method")); // Changes the method based on the ?_method
app.use(morgan("dev")) // logs the requests as they are sent to our sever in the terminal




async function conntectToDB(){ //connection to the database
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}




conntectToDB() // connect to database








// Routes go here
app.get('/',(req,res)=>{
    res.render('home.ejs')
})

// CREATE
app.get('/plants/new',(req,res)=>{
    res.render('plants/new.ejs')
})

app.post('/plants', async (req,res)=>{

    try{
            if(req.body.doesGrowInBahrain){
        req.body.doesGrowInBahrain = true
    }
    else{
        req.body.doesGrowInBahrain = false
    }
    console.log(req.body)
    const addedPlant = await Plant.create(req.body)


    res.redirect('/plants/' + addedPlant._id)


    }
    catch(err){
        console.log(err)
    }

})

// READ: all fruits
app.get('/plants', async (req,res)=>{
    try{
        const allPlants = await Plant.find()
        res.render('plants/list.ejs',{allPlants})

    }
    catch(err){
        console.log(err)
    }
})


app.get('/plants/:id',async(req,res)=>{
    try{
        console.log(req.params.id)
        const {id} = req.params
        const foundPlant = await Plant.findById(id)
        res.render('plants/show.ejs',{foundPlant})

    }
    catch(err){
        console.log(err)
    }
})

app.delete('/plants/:id',async(req,res)=>{
    try{
        await Plant.findByIdAndDelete(req.params.id)
        res.redirect('/plants')

    }
    catch(err){
        console.log(err)
    }

})

app.get('/plants/:id/edit',async(req,res)=>{
    try{
        const foundPlant = await Plant.findById(req.params.id)
        res.render('plants/edit.ejs',{plant: foundPlant})

    }
    catch(err){
        console.log(err)
    }
})


app.put('/plants/:id',async(req,res)=>{
    try{
        req.body.doesGrowInBahrain = Boolean(req.body.doesGrowInBahrain) 
        const updatedPlant = await Plant.findByIdAndUpdate(req.params.id, req.body)
        res.redirect('/plants/' + updatedPlant._id)


    }
    catch(err){
        console.log(err)
    }


})







app.listen(3000,()=>{
    console.log('App is running on port 3000')
}) // app will be waiting for requests on port 3000




