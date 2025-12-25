import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../utility/addToDB";
import Book from "../Book/Book";

const ReadList = () => {
  //worst case
  const [readList, setReadList] = useState([]);
  const [sort, setSort] = useState(""); //let initial obosthay empty string
  const data = useLoaderData();
  console.log(data);

  //outside effect handle korar jonno
  useEffect(() => {
    const storedBookData = getStoredBook();
    //local storage theke string data pabo, kintu main a bookId int
    console.log(storedBookData);
    const ConvertedStoredBooks = storedBookData.map((id) => parseInt(id));
    console.log(ConvertedStoredBooks);
    const myReadList = data.filter((book) =>
      ConvertedStoredBooks.includes(book.bookId)
    );
    console.log(myReadList);
    setReadList(myReadList);
  }, []);

  const handleSort = (type) => {
    setSort(type);
    if (type === "pages") {
      const sortedByPage = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortedByPage);
      console.log(sortedByPage);
    }

    if (type === "ratings") {
      const sortedByRatings = [...readList].sort(
        (a, b) => a.ratings - b.ratings
      );
      setReadList(sortedByRatings);
      console.log(sortedByRatings);
    }
  };
  return (
    <div>
      <details className="dropdown">
        <summary className="btn m-1">Sort By: {sort ? sort : ""}</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li>
            <a onClick={() => handleSort("pages")}>Pages Number</a>
          </li>
          <li>
            <a onClick={() => handleSort("ratings")}>Ratings</a>
          </li>
        </ul>
      </details>
      <Tabs>
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2>Book I Read {readList.length}</h2>
          {readList.map((b) => (
            <Book key={b.bookId} singleBook={b}></Book>
          ))}
        </TabPanel>
        <TabPanel>
          <h2>My Wish List</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
