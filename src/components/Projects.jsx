import { motion } from "framer-motion";

import bookprojectrd from "../images/bookstore-r-d.png";
import drivetimeproject from "../images/Drivetimeproject.png";
import myportfolio from "../images/my-portfolio.png";

const Project = () => {
  return (
    <>
      <div
        id="project"
        className="
          w-full
          max-w-7xl
          mx-auto
          px-5
          overflow-hidden
          min-h-screen
        "
      >
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1
            className="
              text-white
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-bold
            "
          >
            Projects.
          </h1>

          <div
            className="
              w-32
              h-1
              bg-btn-color
              mx-auto
              rounded-full
              mt-4
            "
          ></div>
        </motion.div>

        {/* PROJECT GRID */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-3
            gap-8
            mt-16
          "
        >
          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
            }}
            className="
              bg-[#1b2438]
              rounded-2xl
              overflow-hidden
              transition
              duration-300
            "
          >
            <motion.img
              whileHover={{
                scale: 1.03,
              }}
              transition={{
                duration: 0.4,
              }}
              src={bookprojectrd}
              alt="bookstore"
              className="
                w-full
                h-[230px]
                object-cover
              "
            />

            <div className="p-6">
              <a
                href="https://github.com/praveen-V-11/Bookstore-Project-React-Django.ga"
                target="_blank"
                className="
                  text-white
                  text-2xl
                  sm:text-3xl
                  font-bold
                  break-words
                "
              >
                BookStore
              </a>

              <p className="text-gray-400 mt-3 text-lg">
                Modern BookStore
              </p>

              <div className="flex flex-wrap gap-3 mt-5">
                {["React", "Django", "SQL"].map((tech) => (
                  <motion.button
                    key={tech}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="
                      bg-[#2c354d]
                      text-gray-300
                      px-4
                      py-1
                      rounded-lg
                      text-sm
                    "
                  >
                    {tech}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
            }}
            className="
              bg-[#1b2438]
              rounded-2xl
              overflow-hidden
              transition
              duration-300
            "
          >
            <motion.img
              whileHover={{
                scale: 1.03,
              }}
              transition={{
                duration: 0.4,
              }}
              src={drivetimeproject}
              alt="drivetime"
              className="
                w-full
                h-[230px]
                object-cover
              "
            />

            <div className="p-6">
              <a
                href="https://github.com/praveen-V-11/DriveTime---Sales-Conseltancy---django.git"
                target="_blank"
                className="
                  text-white
                  text-2xl
                  sm:text-3xl
                  font-bold
                  break-words
                "
              >
                Bike And Car Consultancy
              </a>

              <p className="text-gray-400 mt-3 text-lg">
                Modern Drive Time Company
              </p>

              <div className="flex flex-wrap gap-3 mt-5">
                {["React", "Python", "Django"].map((tech) => (
                  <motion.button
                    key={tech}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="
                      bg-[#2c354d]
                      text-gray-300
                      px-4
                      py-1
                      rounded-lg
                      text-sm
                    "
                  >
                    {tech}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
            }}
            className="
              bg-[#1b2438]
              rounded-2xl
              overflow-hidden
              transition
              duration-300
            "
          >
            <motion.img
              whileHover={{
                scale: 1.03,
              }}
              transition={{
                duration: 0.4,
              }}
              src={myportfolio}
              alt="portfolio"
              className="
                w-full
                h-[230px]
                object-cover
              "
            />

            <div className="p-6">
              <a
                href="https://github.com/praveen-V-11/Praveen-portfolio.git"
                target="_blank"
                className="
                  text-white
                  text-2xl
                  sm:text-3xl
                  font-bold
                  break-words
                "
              >
                Portfolio Website
              </a>

              <p className="text-gray-400 mt-3 text-lg">
                Personal developer portfolio
              </p>

              <div className="flex flex-wrap gap-3 mt-5">
                {["React", "Tailwind", "Framer Motion"].map((tech) => (
                  <motion.button
                    key={tech}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="
                      bg-[#2c354d]
                      text-gray-300
                      px-4
                      py-1
                      rounded-lg
                      text-sm
                    "
                  >
                    {tech}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Project;