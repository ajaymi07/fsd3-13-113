

const Book = (props) => {
  return (
    <div>
        <h1>{props.name}</h1>
         <h1>{props.price}</h1>
          <h1>{props.rating}</h1>
           <img src ={props.image}/>


    </div>
  )
}

export default Book;
