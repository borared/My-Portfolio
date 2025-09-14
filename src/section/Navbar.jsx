import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
function Navigation() {
  return (
    <ul className="nav-ul flex flex-col sm:flex-row px-4 space-y-4 sm:space-y-0 sm:space-x-20 font-semibold transition-colors">
      <li className="nav-li transition-colors hover:text-white hover:underline">
        <a className="nav-link" href="#home">
          Home
        </a>
      </li>
      <li className="nav-li transition-colors hover:text-white hover:underline">
        <a className="nav-link" href="#about">
          About
        </a>
      </li>
      <li className="nav-li transition-colors hover:text-white hover:underline">
        <a className="nav-link" href="#work">
          Work
        </a>
      </li>
      <li className="nav-li transition-colors hover:text-white hover:underline">
        <a className="nav-link" href="#contact">
          Contact
        </a>
      </li>
    </ul>
  );
}
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 z-20 backdrop-blur-lg"
    style={{
      background: "rgba(0, 0, 0, 0.1)", // Semi-transparent black
    }}>
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between h-12">
          <a
            href=""
            className="text-xl font-bold transition-colors text-neutral-500 hover:text-white px-4"
          >
            Red Bora.
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-9 flex cursor-pointer text-neutral-500 hover:text-white focus:outline-none relative w-6 h-6 sm:hidden"
          >
            {/* Menu icon */}
            <img
              src="/logo/menu.svg"
              alt="menu"
              className={`absolute w-6 h-6 transition-all duration-300 ${
                isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
              }`}
            />

            {/* Close icon */}

            <img
              src="/logo/close.svg"
              alt="close"
              className={`absolute w-6 h-6 transition-all duration-300 ${
                isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
              }`}
            />
          </button>
          <nav className="hidden sm:flex text-neutral-500">
            <Navigation />
          </nav>
        </div>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-12 left-0 w-full z-20 text-neutral-500 backdrop-blur-lg
            transition-all"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: 10 }}
            style={{ maxHeight: "100vh",
              background: "rgba(0, 0, 0, 1)"
            }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col items-center py-6">
              <Navigation />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
