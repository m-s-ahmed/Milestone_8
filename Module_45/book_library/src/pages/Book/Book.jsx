// import React, { use } from "react";

// const Book = ({ bookPromise }) => {
//   const data = use(bookPromise);
//   console.log(data);
//   return (
//     <div>
//       <h1>Single Book</h1>
//     </div>
//   );
// };

// export default Book;

//data loading third approach
//import React, { use } from "react";
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  console.log(singleBook);
  const {
    bookName,
    bookId,
    author,
    image,
    rating,
    category,
    tags,
    yearOfPublishing,
    publisher,
  } = singleBook;
  return (
    <Link to={`/bookDetails/${bookId}`}>
      {" "}
      <div>
        <div className="card bg-base-100 w-96 shadow-sm border p-5 mt-2 shadow-2xl">
          <figure className="p-4 bg-gray-100 w-2/3 mx-auto">
            <img className="h-[166px]" src={image} alt="Shoes" />
          </figure>
          <div className="card-body">
            <div className="flex justify-center gap-10">
              {tags.map((tag) => (
                <button className="btn ">{tag}</button>
              ))}
            </div>
            <h2 className="card-title">
              {bookName}
              <div className="badge badge-secondary">{yearOfPublishing}</div>
            </h2>
            <p>Author: {author} </p>
            <p>Publisher: {publisher}</p>
            <div className="border-t-2 border-dashed"></div>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">{category}</div>
              <div className="badge badge-outline">
                {rating}
                <FaStarHalfAlt />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
