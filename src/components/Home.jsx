// Home.jsx

import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";
import homepageimg from "../images/homepageimg.png";

const Home = () => {
  return (
    <section
      id="/"
      className="
        w-full
        max-w-7xl
        mx-auto
        px-5
        sm:px-6
        md:px-8
        lg:px-10
        py-6
        md:py-10
        overflow-hidden
        mt-18
      "
    >
      <div
        className="
          flex
          flex-col
          lg:flex-row
          items-center
          justify-between
          gap-6
          md:gap-8
          w-full
        "
      >

        {/* LEFT SECTION */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="
            text-white
            w-full
            lg:w-1/2
          "
        >

          {/* HEADING */}
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-bold
              leading-tight
              text-center
              lg:text-left
            "
          >
            Hi, I'm{" "}

            <span
              className="
                bg-gradient-to-r
                from-green-400
                to-blue-500
                bg-clip-text
                text-transparent
              "
            >
              Praveen
            </span>{" "}

            👋

          </motion.h1>

          {/* PARAGRAPH */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.2,
              duration: 1,
            }}
            className="
              mt-4
              text-gray-300
              text-sm
              sm:text-base
              md:text-lg
              leading-7
              text-center
              lg:text-left
              max-w-[650px]
              mx-auto
              lg:mx-0
            "
          >
            Frontend Developer skilled in React.js,
            Tailwind CSS, Redux, and JavaScript,
            with knowledge of Python and Django
            for backend development.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.4,
              duration: 1,
            }}
            className="
              flex
              flex-col
              sm:flex-row
              items-center
              lg:items-start
              justify-center
              lg:justify-start
              gap-4
              mt-6
            "
          >

            {/* HIRE ME BUTTON */}
            <a href="#contact">

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="
                  bg-btn-color
                  px-6
                  sm:px-7
                  py-3
                  rounded-full
                  text-sm
                  sm:text-base
                  font-semibold
                  text-white
                "
              >
                Hire Me
              </motion.button>

            </a>

            {/* DOWNLOAD BUTTON */}
            <a
              href="/My-New-Resume.pdf"
              download="Praveen_Resume.pdf"
            >

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  border
                  border-btn-color
                  text-btn-color
                  px-6
                  sm:px-7
                  py-3
                  rounded-full
                  text-sm
                  sm:text-base
                  font-semibold
                  hover:bg-btn-color
                  hover:text-white
                  transition
                "
              >

                <FiDownload size={18} />

                Download Resume

              </motion.button>

            </a>

          </motion.div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="
            w-full
            lg:w-1/2
            flex
            justify-center
          "
        >

          <motion.img
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            src={homepageimg}
            alt="homepage"
            className="
              w-full
              max-w-[280px]
              sm:max-w-[340px]
              md:max-w-[400px]
              lg:max-w-[460px]
              object-cover
              rounded-3xl
            "
          />

        </motion.div>

      </div>
    </section>
  );
};

export default Home;