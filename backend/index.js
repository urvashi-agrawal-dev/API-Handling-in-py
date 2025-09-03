import express from 'express';
const app=express();
app.get('/api/products',(req,res)=>{
    const products=[
        {
            id:1,
            name:'table wooden',
            price:200,
            image:'https://www.pexels.com/photo/barefoot-woman-standing-in-a-sunflower-field-12840685/'
        },{
            id:2,
            name:'table metal',
            price:150,
            image:'https://www.pexels.com/photo/majestic-waterfall-in-lush-indonesian-jungle-33687900/'
        },{
            id:3,
            name:'sky',
            price:100,
            image:'https://www.pexels.com/photo/aerial-view-of-paragliders-over-misty-islands-33712720/'
        },{
            id:4,
            name:'vase',
            price:50,
            image:'https://www.pexels.com/photo/cozy-living-room-with-tulips-and-coffee-table-33067303/'
        },{
            id:5,
            name:'berry',
            price:400,
            image:'https://www.pexels.com/photo/elegant-strawberry-display-in-sunlit-setting-33680070/'
        }
    ]
//http://localhost:3000/api/products?search=sky  here ? is queue or search parameter
if(req.query.search){
    const filterProducts=products.filter(product=>product.name.includes(req.query.search))
    res.send(filterProducts);
    return;
}
    setTimeout(()=>{
        res.send(products);
    },3000);
})
const port = process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
});