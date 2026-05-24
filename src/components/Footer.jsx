// Footer.jsx

import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer
      className="
        w-full
        border-t
        border-gray-800
        mt-20
        overflow-hidden
      "
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="
          max-w-7xl
          mx-auto
          px-5
          py-8
          flex
          flex-col
          sm:flex-row
          items-center
          justify-between
          gap-5
        "
      >
        {/* LOGO */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="
            text-white
            text-3xl
            sm:text-4xl
            font-extrabold
            tracking-wide
            cursor-pointer
          "
        >
          PORTFOLIO
          <span className="text-btn-color">.</span>
        </motion.h1>

        {/* COPYRIGHT */}
        <p
          className="
            text-gray-500
            text-sm
            sm:text-base
            text-center
          "
        >
          © 2026 Praveen. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;