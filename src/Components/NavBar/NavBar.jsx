import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import Logo from "../../assets/logo.png";
import { IoMdSearch } from "react-icons/io";
import DarkMode from "./DarkMode";

const Menu = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Top Rated",
    link: "/#services",
  },
  {
    id: 3,
    name: "Kids Wear",
    link: "/#",
  },
  {
    id: 4,
    name: "Mens Wear",
    link: "/#",
  },
  {
    id: 5,
    name: "Electronics",
    link: "/#",
  },
];

const DropDownLinks = [
  {
    id: 1,
    name: "Trending Products",
    link: "/#",
  },
  {
    id: 2,
    name: "Best Selling",
    link: "/#",
  },
  {
    id: 3,
    name: "Top Rated",
    link: "/#",
  },
];

const NavBar = ({ handleOrderPopup }) => {
  return (
    <div className="bg-white shadow-md dark:bg-gray-900 dark:text-white duration-200 transition-colors relative z-40">
      {/* Upper NavBar */}
      <div className="bg-primary/40 py-2">
        <div className="container mx-auto flex items-center justify-between">
          <div>
            <a href="#" className="font-bold text-2xl sm:text-3xl flex gap-2">
              <img src={Logo} alt="Logo" className="w-10 uppercase" />
              Shopsy
            </a>
          </div>
          {/* search bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="search"
                className="w-50 sm:w-50 bg-white group-hover:w-75 transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border focus:border-primary dark:border-gray-500 dark:bg-gray-800 dark:text-white"
              />
              <IoMdSearch className="text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
            </div>
            <button
              onClick={() => handleOrderPopup()}
              className="bg-linear-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group">
              <span className="group-hover:block hidden transition-all duration-200">
                Order
              </span>
              <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" />
            </button>
            {/* Dark mode switch */}
            <div>
              <DarkMode />
            </div>
          </div>
        </div>
      </div>
      {/* Lower NavBar */}
      <div className="flex justify-center">
        <ul className="sm:flex hidden items-center gap-4">
          {Menu.map((item) => (
            <li key={item.id}>
              <a
                href={item.link}
                className="inline-block px-4 hover:text-primary duration-200">
                {item.name}
              </a>
            </li>
          ))}
          {/* single dropdown and links */}
          <li className="group relative cursor-pointer">
            <a
              href="#"
              className="flex items-center gap-0.5 py-2 hover:text-primary duration-200">
              Trending Products
              <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
            </a>
            <div className="absolute z-9999 hidden group-hover:block w-37.5 rounded-md bg-white p-2 text-black shadow-md dark:bg-black dark:text-white">
              <ul>
                {DropDownLinks.map((item) => (
                  <li key={item.id} className="my-2">
                    <a
                      href={item.link}
                      className="inline-block w-full rounded-md py-2 px-0.5 hover:text-black hover:bg-primary/20 dark:hover:bg-primary duration-200">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
