const express = require('express')

const cors = require('cors');
const path = require('path')
const fs = require('fs')

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req,res)=>{
    res.send('hello its working');
})

app.post('/create', (req,res)=>{
    console.log('create',req.body);
    const mypath = path.join(__dirname,req.body.data);
    if(!fs.existsSync(mypath))
    {
        fs.mkdirSync(mypath)
        res.send({result : 'Directory has been Created'});
    }
    else{
        res.send({result : 'Directory Already exist'});
    }
    
})

app.post('/delete', (req,res)=>{
    
    const mypath = path.join(__dirname,req.body.data);
    console.log('delete',mypath);
    if(fs.existsSync(mypath))
    {
        fs.rmdirSync(mypath)
        
        //fs.rename
        res.send({result : 'Directory has been Deleted'});
    }
    else{
        res.send({result : 'Directory not found'});
    }
    
})



app.listen(6500);