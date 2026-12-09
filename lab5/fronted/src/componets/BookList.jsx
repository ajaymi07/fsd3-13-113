import { Books } from "../data";
import Book from './Book';

const BookList = () => {
  return <>
  <ul>
    {
           Books.map((item)=><book{...item}/>)
    }
  </ul>
  </>;
    
  
};

export default BookList;