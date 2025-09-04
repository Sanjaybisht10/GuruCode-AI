import { User } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <nav className="w-full px-6 py-4 bg-white shadow-md">
      <div className="flex justify-between items-center">
        
        {/* Left: Brand Name */}
        <motion.h1
          initial={{ opacity: 0, x: -50 }}   // left side se invisible start
          animate={{ opacity: 1, x: 0 }}     // visible aur normal jagah pe aayega
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl lg:text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 
            bg-clip-text text-transparent cursor-pointer hover:scale-105 transition-transform"
        >
          GuruCode AI
        </motion.h1>

        {/* Right: Profile Icon */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}   // right side se invisible start
          animate={{ opacity: 1, x: 0 }}    // normal jagah pe aayega
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          whileHover={{ scale: 1.1, rotate: 5 }}  // hover animation
          className="w-11 h-11 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full 
            flex items-center justify-center shadow-lg cursor-pointer"
        >
          <User size={22} className="text-white" />
        </motion.div>

      </div>
    </nav>
  );
};

export default Navbar;
