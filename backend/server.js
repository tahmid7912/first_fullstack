import express from "express"

const app = express()

app.get('/',(req,res)=>{
    res.send('server chalu')
})

//example of 5 arrray 
app.get("/api/jokes",(req,res)=>{
    const jokes=[

{
    id:1,
    title:"A joke",
    content:"this is "
},
{
    id:2,
    title:"A joke",
    content:"this is "
},
{
    id:3,
    title:"A joke",
    content:"this is "
},
{
    id:4,
    title:"A joke",
    content:"this is "
},
{
    id:5,
    title:"A joke",
    content:"this is "
},
{
    id:6,
    title:"A joke",
    content:"this is "
},

    ];
    res.send(jokes)
})

const port  = process.env.PORT|| 3000
app.listen(port,()=>{
    console.log(`server running at localhost:${port}`)
}
)
