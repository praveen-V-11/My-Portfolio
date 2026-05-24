// Education.jsx

import educationimg from "../images/eduaction-img.png";
import { FaGraduationCap } from "react-icons/fa";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <section
      id="education"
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
      "
    >
      <div className="w-full">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2
            className="
              text-btn-color
              text-sm
              tracking-widest
            "
          >
            LEARNING PATH
          </h2>

          <h1
            className="
              text-4xl
              sm:text-5xl
              lg:text-6xl
              text-white
              font-bold
              mt-2
            "
          >
            Education
          </h1>

        </motion.div>

        {/* MAIN CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            flex
            flex-col
            lg:flex-row
            items-start
            gap-5
            md:gap-6
            mt-6
          "
        >

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="
              w-full
              lg:w-[40%]
              flex
              justify-center
            "
          >

            <motion.img
              whileHover={{ scale: 1.02 }}
              src={educationimg}
              alt="education"
              className="
                w-full
                max-w-[300px]
                sm:max-w-[360px]
                md:max-w-[420px]
                lg:max-w-[460px]
                rounded-3xl
                object-cover
              "
            />

          </motion.div>

          {/* RIGHT CARDS */}
          <div
            className="
              w-full
              lg:w-[60%]
              space-y-4
            "
          >

            {/* CARD 1 */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="
                bg-div-color
                p-6
                md:p-7
                rounded-2xl
              "
            >

              <div
                className="
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  gap-4
                "
              >

                {/* LEFT */}
                <div className="flex items-center">

                  <motion.div
                    whileHover={{
                      rotate: 10,
                      scale: 1.1,
                    }}
                  >

                    <FaGraduationCap
                      size={42}
                      className="
                        border
                        border-white
                        text-btn-color
                        rounded-xl
                        p-2
                      "
                    />

                  </motion.div>

                  <div className="ml-3">

                    <h2
                      className="
                        text-white
                        text-xl
                        sm:text-2xl
                        font-semibold
                      "
                    >
                      Vinayaga Mission College
                    </h2>

                    <p className="text-gray-400 text-sm mt-1">
                      Salem, Tamil Nadu
                    </p>

                  </div>

                </div>

                {/* YEAR */}
                <button
                  className="
                    bg-black
                    px-4
                    py-2
                    border
                    border-gray-500
                    rounded-full
                    text-sm
                    text-white
                  "
                >
                  2021 - 2024
                </button>

              </div>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-4
                  text-gray-400
                  text-sm
                  sm:text-base
                  leading-7
                "
              >
                Completed graduation with strong interest
                in frontend development and modern web
                technologies.
              </p>

            </motion.div>

            {/* CARD 2 */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="
                bg-div-color
                p-6
                md:p-7
                rounded-2xl
              "
            >

              <div
                className="
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  gap-4
                "
              >

                {/* LEFT */}
                <div className="flex items-center">

                  <motion.div
                    whileHover={{
                      rotate: 10,
                      scale: 1.1,
                    }}
                  >

                    <FaGraduationCap
                      size={42}
                      className="
                        border
                        border-white
                        text-btn-color
                        rounded-xl
                        p-2
                      "
                    />

                  </motion.div>

                  <div className="ml-3">

                    <h2
                      className="
                        text-white
                        text-xl
                        sm:text-2xl
                        font-semibold
                      "
                    >
                      QSpiders Training Institute
                    </h2>

                    <p className="text-gray-400 text-sm mt-1">
                      Bangalore, India
                    </p>

                  </div>

                </div>

                {/* YEAR */}
                <button
                  className="
                    bg-black
                    px-4
                    py-2
                    border
                    border-gray-500
                    rounded-full
                    text-sm
                    text-white
                  "
                >
                  2024 - 2025
                </button>

              </div>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-4
                  text-gray-400
                  text-sm
                  sm:text-base
                  leading-7
                "
              >
                Completed Python Full Stack Development
                focused on React.js, Django, JavaScript,
                SQL, and modern web applications.
              </p>

            </motion.div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Education;