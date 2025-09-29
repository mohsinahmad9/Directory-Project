const fs = require('fs')
const path = require('path')
const mypath = path.join(__dirname,"mohsin");
//console.log(fs);

//fs.mkdirSync("saad");
//fs.rmdirSync("umar")

fs.writeFileSync(mypath+"/mohsin.txt", "My name is Mohsin Ahmad");
//var data = fs.readFileSync("mohsin.txt", "utf-8");
//console.log(data);

//fs.unlinkSync("mohsin.txt")