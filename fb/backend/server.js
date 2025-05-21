import express from 'express';

const app=express();

app.get('/',(res,req)=>{
    res.setEncoding('server is ready');
});

const port =process.env.PORT || 3000;

app.listen(port ,()=>{
    console.log(`Server at https://localhost:${port}`);
});