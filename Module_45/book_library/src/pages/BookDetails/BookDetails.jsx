import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../utility/addToDB";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { ToastContainer, toast } from "react-toastify";

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const { id } = useParams();
  console.log(id);
  const bookId = parseInt(id);
  const data = useLoaderData();
  console.log(data);
  console.log(id, data);
  const singleBook = data.find((book) => book.bookId === bookId);
  console.log(singleBook);

  const { bookName, image } = singleBook;
  //make a function
  const handleMarkAsRead = (id) => {
    //store with id
    //where to store
    //array or collection
    //if book already exist then show an alert
    //if book not exist then push in the collection or array

    MySwal.fire({
      title: "Drag me!",
      icon: "success",
      draggable: true,
    });

    toast("Wow so easy!");
    addToStoredDB(id);
  };

  return (
    <div className="w-2/3 mx-auto">
      <h1>Ami book details</h1>
      <img className="w-48" src={image} alt="" />
      <h4>Book Name: {bookName}</h4>
      <ToastContainer />
      <button
        onClick={() => handleMarkAsRead(id)}
        className="btn btn-accent m-2"
      >
        Mark as Read
      </button>
      <button className="btn btn-info m-2">Add to Wishlist</button>
    </div>
  );
};

export default BookDetails;



