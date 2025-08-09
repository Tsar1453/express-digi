import express from 'express'
const app=express();
const port=3000;

const myLogger = function (req, res, next) {
  console.log('LOGGED')
  next()
}
app.use(express.json())
app.use(myLogger);

let teaData =[];
let nextID=1;
app.post('/teas',(req,res)=>{
    const {name,price}=req.body;
    const newTea={id:nextID++,name,price};
    teaData.push(newTea);
    res.status(201).send(newTea);
})
app.get('/teas',(req,res)=>{
    return res.status(200).send(teaData);
});
app.get('/teas/:id',(req,res)=>{
    const tea=teaData.find(t=> t.id === parseInt(req.params.id));
    if(!tea){
        return res.status(404).send("Not found",req.params.id);
    }
    return res.status(200).send(tea);
});
//update tea
app.put('/teas/:id',(req,res)=>{
    const teaId=req.params.id;
    const tea=teaData.find(t=> t.id === parseInt(req.params.id));
    if(!tea){
        return res.status(404).send(`Not found ${tea}`,req.params.id);
    }
    const {name,price}=req.body;
    tea.name=name;
    tea.price=price;
    res.status(200).send(tea);
})

//Delete tea
app.delete('/teas/:id',(req,res)=>{
    const prv=teaData.length;
    teaData=teaData.filter(t=>t.id!==parseInt(req.params.id));
    const nxt=teaData.length;
    if(nxt==prv){
        return res.status(404).send(`Requested id not found ${parseInt(req.params.id)}`);
    }
    return res.status(200).send(teaData);
});

app.listen(3000,()=>{
    console.log(`Server is running at ${port}...`);
})
