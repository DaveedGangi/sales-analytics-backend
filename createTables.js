const pool=require("./db");

const createTables=async()=>{

    try{
        //customers table 
        await pool.query(`create table if not exists customers(
        id serial primary key, 
        name varchar(100) unique,
        type varchar(50))`
        );

        //products table 
        await pool.query(`create table if not exists products(
            id serial primary key,
            name varchar(100) unique,
            category varchar(50),
            price decimal(10,2))`);

        //orders table
        await pool.query(`create table if not exists orders(
            id serial primary key,
            product_id int references products(id),
            customer_id int references customers(id),
            quantity int,
            price decimal(10,2),
            order_date date,
            region varchar(50))`);
        
        //analytic reports table 
        await pool.query(`create table if not exists analytics_reports(
            id serial primary key,
            report_date timestamp,
            start_date date,
            end_date date,
            total_orders int,
            total_revenue decimal(15,2),
            average_order_value decimal(15,2),
            top_products json,
            top_customers json,
            region_wise_stats json,
            category_wise_stats json,
            created_at timestamp default now()

            )`);

        console.log("Tables created successfully");



        


    }
    catch(err){
        console.log("error while creating tables",err.message);
    }
};

createTables().then(()=>process.exit());

