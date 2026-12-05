const fs=require("fs")
const path=require("path")


file_path=path.join(__dirname,"../data/books.json")
let id=0;

async function addBooks(bookData){
const dir=path.dirname(file_path)
if(!fs.existsSync(dir)){
    fs.mkdirSync(dir,{recursive:true})
}
let data=[]

if(fs.existsSync(file_path)){
    data=JSON.parse(fs.readFileSync(file_path,"utf-8"))
}else{
     fs.writeFileSync(file_path,JSON.stringify(data,null,4))
}

bookData.id=id++;
data.push(bookData)
fs.writeFileSync(file_path,JSON.stringify(data,null,4))
console.log("Book JSON updated successfully!");
}

