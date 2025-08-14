import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UserContext } from '../UseContext/ShareContexstProvider';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, setUser } = useContext(UserContext);
  const nav = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  function LogOut() {
    localStorage.removeItem("token");
    setUser(null);
    nav("/login");
    toast.success("Log Out");
  }

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-8"
            alt="Logo"
          />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            LINK POST
          </span>
        </Link>

        
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg 
            md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 
            dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
        >
          <span className="sr-only">Open main menu</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15" />
          </svg>
        </button>

        {/* القايمة */}
        <div className={(isOpen ? 'block' : 'hidden') + ' w-full md:block md:w-auto'} id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 
            md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white 
            dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">

            {user ? (
              <>
                <li className="flex items-center gap-4 p-3">
                  <img
                    className="w-10 h-10 rounded-full"
                    src={user.photo || "https://via.placeholder.com/40"}
                    alt="User avatar"
                  />
                  <div className="font-medium dark:text-white">
                    <div>Hello {user.name}</div>
                  </div>
                  <i
                    onClick={LogOut}
                    className="fa-solid fa-right-from-bracket cursor-pointer text-red-500 hover:text-red-700"
                    title="Logout"
                  ></i>
                </li>
                <li>
                  <NavLink to="/profile" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent 
                    md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 
                    dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                    Profile
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/editProfile" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent 
                    md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 
                    dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                    Edit Profile
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink to="/register" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent 
                    md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 
                    dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                    Register
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/login" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent 
                    md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 
                    dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">
                    Login
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>

      </div>
    </nav>
  );
}



















