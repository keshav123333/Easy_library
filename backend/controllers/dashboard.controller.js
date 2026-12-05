const fs=require("fs")
const path=require("path")
const file_path=path.join(__dirname,"../data/books.json")


async function getBooks(req,res){
    
    const dir=path.dirname(file_path)

    if(!fs.existsSync(dir)){
        return res.status(404).json({message:"No books found"})
    }
    if(!fs.existsSync(file_path)){
        return res.status(404).json({message:"No books found"})
    }

    
    try{
        const data=JSON.parse(fs.readFileSync(file_path,"utf-8"))
        res.status(200).json({book:data})

    }
    catch(err){
        res.status(500).json({message:"Error reading books data"})
    }
}

