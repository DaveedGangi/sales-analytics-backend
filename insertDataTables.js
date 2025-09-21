const pool=require("./db");

// customers info
const customers=[
    {name:"Daveed Gangi",type:"Regular"},
    {name:"Mahesh Babu",type:"VIP"},
    {name:"Prabhas", type:"VIP"},
    {name:"Ashwini",type:"Regular"}
]

//we inserting customers
const insertCustomers=async()=>{

    try{

        for (let c of customers){
        await pool.query(
            `insert into customers(name,type) values($1,$2) 
            on conflict(name) do nothing`,
            [c.name,c.type]
        );
       
    }
    console.log("customers inserted successfully");

    }
    catch(err){
        console.log("Error happening while inserting customers ",err.message);
    }
 
}



//products info
const products=[
    {name:"watch",category:"Electronics",price:2200},
    {name:"mobile",category:"Electronics",price:34000},
    {name:"T-shirt",category:"Cloths",price:1300},
    {name:"dinner-table",category:"Home-appliance",price:7000}
];


//inserting products into the products table
const insertProducts=async()=>{
    try{

        for (let p of products){
            await pool.query(`insert into products(name,category,price) values($1,$2,$3)
                on conflict(name) do nothing`,
                [p.name,p.category,p.price]
            )
        }
        console.log("products inserted successfully");
    }
    catch(err){
        console.log("error while inserting products",err.message);
    }
 
};





// orders info 
const orders=[
    {product_id:1,customer_id:1,quantity:2,price:2200,order_date:"2025-09-01",region:"India"},
    {product_id:2,customer_id:1,quantity:1,price:6733,order_date:"2025-09-06",region:"Japan"},
    {product_id:3,customer_id:2,quantity:3,price:79999,order_date:"2025-09-15",region:"China"}

];

//insert the orders
const insertOrders=async()=>{
    try{
        for(let o of orders){
            await pool.query(`insert into orders(product_id,customer_id,quantity,price,order_date,region) 
            values($1,$2,$3,$4,$5,$6)`, 
        [o.product_id,o.customer_id,o.quantity,o.price,o.order_date,o.region])
        }
        console.log("Orders are successfully inserted");
    }
    catch(err){
        console.log("error while inserting the orders",err.message);
    }
   

};




const runInserts=async()=>{
    try{
    await insertCustomers();
    await insertProducts();
    await insertOrders();
    }
    catch(err){
        console.log("error while inserting the data",err.message);
    }
    finally{
        await pool.end();
        process.exit(0);
    }

}

runInserts();
