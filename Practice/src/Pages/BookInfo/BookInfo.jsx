import { useContext } from 'react';
import UserContext from '../../UseContext/UserContext';

const BookInfo = () => {
 
  const bookData = useContext(UserContext);


  const BookData =bookData;
  
  const {Books} = BookData;
  
  
  console.log(BookData)
  console.log(Books)




  return (
    <section >
      <h2> Book Details</h2>
      <div >
        {Books.map((book) => (
          <article key={book.id}>
            <h3>{book.name}</h3>
            <p><strong>Writer:</strong> {book.writer}</p>
            <p><strong>Year Introduced:</strong> {book.year}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BookInfo;
