import { RiMoonFill, RiSunFill } from "@remixicon/react";
import { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import { useNavigate } from "react-router";

const Navbar = ({ lenis }) => {
  const navigate = useNavigate();

  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false);


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token!==null) setIsLogin(true);
  });

  useEffect(() => {
    if (isDarkTheme) document.querySelector("html").classList.add("dark");
    else document.querySelector("html").classList.remove("dark");
  }, [isDarkTheme]);

  const handleTheme = () => {
    setIsDarkTheme((theme) => !theme);
  };

  const handleScroll = (id) => {
    if (lenis.current) {
      lenis.current.scrollTo(`#${id}`, {
        offset: 0,
        duration: 1.5,
      });
    }
    setMenuOpen(false); // close menu after clicking
  };

  return (
    <div className="fixed container top-10 z-50 w-full px-5 py-3 rounded-2xl backdrop-blur-lg bg-light-surface/20 dark:bg-dark-surface/20 border border-light-border dark:border-dark-border text-light-text-primary dark:text-dark-text-primary transition-all duration-300">
      <div className="flex justify-between items-center">
        {/* logo and name */}
        <div className="flex gap-3 items-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            StoryKraft
          </h1>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-5 items-center">
          <ul className="flex gap-7 text-lg md:text-2xl font-semibold">
            <a onClick={() => handleScroll("blogs")} className="cursor-pointer">
              Blogs
            </a>
            <a
              onClick={() => handleScroll("contact")}
              className="cursor-pointer"
            >
              Contact
            </a>
          </ul>
          <div
            className="bg-dark-background dark:bg-light-background p-3 rounded-full transition-all duration-300 cursor-pointer"
            onClick={handleTheme}
          >
            {isDarkTheme ? (
              <RiSunFill className="text-light-text-primary transition-all duration-300" />
            ) : (
              <RiMoonFill className="text-dark-text-primary transition-all duration-300" />
            )}
          </div>
          {isLogin ? (
            <div className="bg-dark-background dark:bg-light-background text-xl p-3 rounded-full transition-all duration-300 cursor-pointer">
              {isDarkTheme ? (
                <FaUser className="text-light-text-primary transition-all duration-300" />
              ) : (
                <FaUser className="text-dark-text-primary transition-all duration-300" />
              )}
            </div>
          ) : (
            <button onClick={()=>navigate('/login')} className="bg-light-accent-red px-6 py-2 rounded-md text-light-text-primary dark:text-dark-text-primary font-bold mx-auto mt-2">
              Login
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-3">
          <div
            className="bg-dark-background dark:bg-light-background p-2 rounded-full cursor-pointer transition-all duration-300"
            onClick={handleTheme}
          >
            {isDarkTheme ? (
              <RiSunFill className="text-light-text-primary" />
            ) : (
              <RiMoonFill className="text-dark-text-primary" />
            )}
          </div>

          <button
            className="flex flex-col justify-between w-6 h-6 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className={`block h-0.5 w-full bg-current transform transition duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-current transition duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-current transform transition duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile nav menu */}
      {menuOpen && (
        <ul className="flex flex-col gap-4 mt-4 text-lg font-semibold md:hidden text-center">
          <a onClick={() => handleScroll("blogs")} className="cursor-pointer">
            Blogs
          </a>
          <a onClick={() => handleScroll("contact")} className="cursor-pointer">
            Contact
          </a>
          {isLogin ? (
            <div className="">Profile</div>
          ) : (
            <button className="bg-light-accent-red px-6 py-2 rounded-md text-light-text-primary dark:text-dark-text-primary font-bold mx-auto mt-2">
              Login
            </button>
          )}
        </ul>
      )}
    </div>
  );
};

export default Navbar;
