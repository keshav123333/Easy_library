const fs=require("fs")
const path=require("path")
const { v4: uuidv4 } = require('uuid');
const file_path=path.join(__dirname,"../data/books.json")
const {addBooks}=require("../helperFunction/Bookcontroller")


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

async function addBook(req,res){
    try{
        const bookData=req.body;
    const id=uuidv4();
    bookData.id=id;
    addBooks(bookData)

    res.status(200).json({message:"Book added successfully"})
    }
    catch(err){
        res.status(500).json({message:"Error adding book data"})
    }

}

async function getBookById(req,res){
    const {id} = req.params;
    const dir=path.dirname(file_path)
    if(!fs.existsSync(dir)){
        return res.status(404).json({message:"No books found"})
    }
    if(!fs.existsSync(file_path)){
        return res.status(404).json({message:"No books found"})
    }
    try{
        const data=JSON.parse(fs.readFileSync(file_path,"utf-8"))
        const book=data.find((book) => book.id === id)
        if(!book){
            return res.status(404).json({message:"Book not found"})
        }
        res.status(200).json({book})
    }
    catch(err){
        res.status(500).json({message:"Error reading book data"})
    }
}