const express =  require ("express");
const mongoose =  require ("mongoose");
const router = require ("./Routes/PromotionRoute");

const app = express();

//middleware
app.use(express.json());
app.use("/Promotions", router);
app.get('/',(req,res)=> res.send("server is up"));



mongoose.connect("mongodb+srv://admin:snazzy123@snazzy.vopoe0w.mongodb.net")
.then(()=> console.log ("Connected to MongoDB"))
.then(() =>{
    app.listen(5000);
})
.catch((err) => console.log((err)));