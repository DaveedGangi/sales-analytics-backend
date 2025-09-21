
const pool=require("./db");

const generateAnalyticsReports=async(start_date,end_date)=>{

    try{
        //total orders 
        const totalOrders=await pool.query(`
            select count(*) as total_orders from orders
            where order_date between $1 and $2`,
        [start_date,end_date]);
        const total_orders=parseInt(totalOrders.rows[0].total_orders);

        // total revenue 
        const totalRevenue=await pool.query(`
            select sum(quantity*price) as total_revenue from orders 
            where order_date between $1 and $2`,
        [start_date,end_date]);

        const total_revenue=parseFloat(totalRevenue.rows[0].total_revenue) ||0;

        //average order value 
        const average_order_value=total_orders?total_revenue/total_orders:0;


        // top products 
        const topProducts=await pool.query(` 
            select p.name , sum(o.quantity) as total_sold 
            from orders o join products p on o.product_id=p.id 
            where o.order_date between $1 and $2 
            group by p.name 
            order by total_sold desc 
            limit 5`,
        [start_date,end_date]);
        const top_products=topProducts.rows;

        //top customers taking from order table with customers table 
        const topCustomerRes=await pool.query(`
            select c.name ,sum(price*quantity) as total_spent
            from customers c join orders o on c.id=o.customer_id
            where o.order_date between $1 and $2 
            group by c.name 
            order by total_spent desc 
            limit 5`,
        [start_date,end_date]);
        const top_customers=topCustomerRes.rows;

        // region wise stats 

    const regionRes=await pool.query(`
        select region ,count(*)as orders_count,sum(price*quantity) as revenue 
        from orders
        where order_date between $1 and $2 
        group by region`,
    [start_date,end_date]);

    const region_wise_stats=regionRes.rows;


    //category wise stats 
    const categoryWisRe=await pool.query(` 
        select p.category,sum(quantity) as orders_count,sum(o.price*o.quantity) as revenue
        from orders o join products p on o.product_id=p.id 
        where o.order_date between $1 and $2 
        group by p.category`,
    [start_date,end_date]);
    const category_wise_stats=categoryWisRe.rows;



    const analyticData={
            total_orders,
            total_revenue,
            average_order_value,
            top_products,
            top_customers,
            region_wise_stats,
            category_wise_stats,
        
    }

    //insert into the analytic reports 
            


    await pool.query(` 
        insert into analytics_reports
        (report_date,start_date,end_date,total_orders,total_revenue,average_order_value,top_products,top_customers,region_wise_stats,category_wise_stats)
        values
        (now(),$1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [start_date,end_date,total_orders,total_revenue,average_order_value,
        JSON.stringify(top_products),
        JSON.stringify(top_customers),
        JSON.stringify(region_wise_stats),
        JSON.stringify(category_wise_stats)
    ]);

    console.log("successfully generated analytics");
    return analyticData;
    }
    catch(err){
        console.log("error while insert data",err.message);
        throw err;
    }


}

//generateAnalyticsReports("2025-09-01","2025-09-30").then(()=>pool.end());

module.exports=generateAnalyticsReports;