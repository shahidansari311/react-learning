import express from "express";

const app= express();

app.get('/api/products',(req,res)=>{
    const products=[
    {
        "id": "P001",
        "name": "Wireless Bluetooth Headphones",
        "category": "Electronics",
        "price": 1999
      },
      {
        "id": "P002",
        "name": "Men's Cotton T-Shirt",
        "category": "Clothing",
        "price": 499
      },
      {
        "id": "P003",
        "name": "Ceramic Coffee Mug",
        "category": "Home & Kitchen",
        "price": 249
      },
      {
        "id": "P004",
        "name": "USB-C Fast Charger",
        "category": "Electronics",
        "price": 899
      },
      {
        "id": "P005",
        "name": "Yoga Mat (6mm)",
        "category": "Fitness",
        "price": 799
      }
    ]

    //https:localhost:3000/api/products?search=${anything}

    if(req.query.search){
        const filpro=products.filter(product=> product.name.includes(req.query.search));

        res.send(filpro);
        return;
    }

    setTimeout(() => {
        res.send(products);
    }, 3000);
    
})

const port=process.env.PORT || 3000;

app.listen(port,()=>{
    console.log(`Server Running on port ${port}`);
})
