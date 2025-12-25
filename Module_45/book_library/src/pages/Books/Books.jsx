import React, { Suspense } from "react";
//import React, { Suspense, useEffect, useState } from "react";
import Book from "../Book/Book";

const Books = ({ data }) => {
  //   const [allBooks, setAllBooks] = useState([]);
  //   useEffect(() => {
  //     fetch("booksData.json")
  //       .then((res) => res.json())
  //       .then((data) => {
  //         //console.log(data);
  //         setAllBooks(data);
  //       });
  //   }, []);

  //Data loading another way

  //const bookPromise = fetch("./bookData.json").then((res) => res.json());

  return (
    <div>
      <h1>Books</h1>
      <Suspense fallback={<span>Loading......</span>}>
        {/* <Book bookPromise={bookPromise}></Book> */}
        {/* jehutu data ta array sejonno map kore dite pari */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.map((singleBook) => (
            <Book key={singleBook.bookId} singleBook={singleBook}></Book>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Books;
