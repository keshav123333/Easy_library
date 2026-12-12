const {UseState, useEffect} = require("react");

const {useParams} = require("react-router-dom");


function OpenBook(){
    const {bookId} = useParams();

    const [book,setBook] = UseState({});
    
    
    useEffect(()=>{
        async function fetchBook(){
            const response = await fetch(`http://localhost:5000/api/books/${bookId}`);
            const data = await response.json();
            setBook(data);
        }
       try{
         fetchBook();
       }
       catch(error){
        console.error("Error fetching book in OpenBook:", error);
       }
    })






    return (
        <>
        <div className="bookInfo">


        </div>
        <div className="bookReader">

            
        </div>

        
        </>
    )
}