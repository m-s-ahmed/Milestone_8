import Link from "./Link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const navigationData = [
  {
    name: "Home",
    path: "/home",
    id: 1,
  },
  {
    name: "About Us",
    path: "/about-us",
    id: 2,
  },
  {
    name: "Services",
    path: "/services",
    id: 3,
  },
  {
    name: "Contact",
    path: "/contact",
    id: 4,
  },
  {
    name: "Blog",
    path: "/blog",
    id: 5,
  },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const links = navigationData.map((route) => (
    <Link key={route.id} route={route}></Link>
  ));
  return (
    <>
      <nav className="flex justify-between mx-10 mt-4 text-black">
        <span className="flex" onClick={() => setOpen(!open)}>
          {open ? (
            <X className="md:hidden"></X>
          ) : (
            <Menu className="md:hidden"></Menu>
          )}

          <ul
            className={`md:hidden absolute bg-amber-400 duration-1000 ${
              open ? "top-12" : "-top-40"
            }`}
          >
            {links}
          </ul>

          <h3 className="ml-4">My Navbar</h3>
        </span>

        <ul className="md:flex hidden ">{links}</ul>

        <button>Sign In</button>
      </nav>

      {/* <ul className="flex">
        {navigationData.map((route) => (
          <Link key={route.id} route={route}></Link>
        ))}
      </ul> */}

      {/* <ul className="flex">
        {navigationData.map((route) => (
          <li className="mr-10">
            <a href={route.path}>{route.name}</a>
          </li>
        ))}
      </ul> */}

      {/* <ul className="flex">
        <li className="mr-10">
          <a href="/">Home</a>
        </li>
        <li className="mr-10">
          <a href="/about">About</a>
        </li>
        <li className="mr-10">
          <a href="/blog">Blog</a>
        </li>
      </ul> */}
    </>
  );
};

export default NavBar;
