require("dotenv").config();
const express= require("express");
const app = express();

const mongoose= require("mongoose");
app.use(express.json());

const port = process.env.PORT || 3000;


async function dbconnection() {
    try {
     await mongoose.connect(process.env.URL)
        console.log(process.env.URL);
        console.log('Connected!');
    } catch (error) {
        console.log(error);
        
    }
    
}
dbconnection();
const Product = require("./models/product");



app.post("/api/products", async (req, res) => {
    try {
        const { name, category, price } = req.body;

        if (!name || !category || !price) {
        return  res.status(400).json({
         msg: "All fields are required"

            });
        }

        const product = await Product.create({
            name,
            category,
            price
        });

        res.status(201).json({
            msg: "Product created",
            data: product
        });

    } catch (error) {
         console.log(error);
         res.status(500).json({ error: error.message });
    }
        });


app.get("/api/products", async (req, res) => {
    try {

        
        const products = await Product.find(req.query);

        res.json({
            count: products.length,
            data: products
        });

    } catch (error) {
      
        }
    });
 
 app.listen(port,()=>{
    console.log(`server is running at port ${port}`);
    });