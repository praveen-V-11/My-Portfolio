// Certifications.jsx

import { FaAward } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";

const Certifications = () => {
  return (
    <section
      id="certification"
      className="
        w-full
        max-w-7xl
        mx-auto
        px-5
        sm:px-6
        md:px-8
        lg:px-10
        py-4
        md:py-6
        overflow-hidden
        mt-15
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
              font-semibold
            "
          >
            ACHIEVEMENTS
          </h2>

          <h1
            className="
              text-white
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-bold
              mt-2
              leading-tight
            "
          >
            Certifications & Sports
          </h1>

        </motion.div>

        {/* CARDS */}
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-8
            mt-6
          "
        >

          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="
              bg-[#0d1540]
              p-7
              md:p-8
              rounded-3xl
              relative
              overflow-hidden
              min-h-[320px]
              flex
              flex-col
              justify-between
            "
          >

            {/* ICON */}
            <motion.div
              whileHover={{
                rotate: 10,
                scale: 1.05,
              }}
              className="
                absolute
                top-5
                right-5
                bg-green-500
                p-4
                rounded-2xl
              "
            >

              <FaAward
                className="text-white"
                size={22}
              />

            </motion.div>

            <div>

              <p className="text-gray-400 text-sm">
                QSpiders / Python Full Stack
              </p>

              <h2
                className="
                  text-white
                  text-2xl
                  lg:text-3xl
                  font-bold
                  mt-5
                  leading-snug
                  max-w-[90%]
                "
              >
                Python Full Stack
                Development Certification
              </h2>

              <p
                className="
                  text-gray-400
                  mt-5
                  text-sm
                  sm:text-base
                  leading-8
                "
              >
                Completed Full Stack Development
                training focused on React.js,
                JavaScript, Python, Django,
                SQL, and modern web applications.
              </p>

            </div>

            {/* BUTTON */}
            <motion.a
              href="/certificates/Qspiders-certificate.jpeg"
              target="_blank"
              whileHover={{ x: 3 }}
              className="
                flex
                items-center
                gap-2
                text-btn-color
                font-semibold
                mt-6
                text-sm
              "
            >

              View Certificate

              <FiExternalLink size={18} />

            </motion.a>

          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="
              bg-[#0d1540]
              p-7
              md:p-8
              rounded-3xl
              relative
              overflow-hidden
              min-h-[320px]
              flex
              flex-col
              justify-between
            "
          >

            {/* ICON */}
            <motion.div
              whileHover={{
                rotate: 10,
                scale: 1.05,
              }}
              className="
                absolute
                top-5
                right-5
                bg-green-500
                p-4
                rounded-2xl
              "
            >

              <FaAward
                className="text-white"
                size={22}
              />

            </motion.div>

            <div>

              <p className="text-gray-400 text-sm">
                Football / Sports Achievement
              </p>

              <h2
                className="
                  text-white
                  text-2xl
                  lg:text-3xl
                  font-bold
                  mt-5
                  leading-snug
                  max-w-[90%]
                "
              >
                South-Zone Football
                Tournament Certificate
              </h2>

              <p
                className="
                  text-gray-400
                  mt-5
                  text-sm
                  sm:text-base
                  leading-8
                "
              >
                Represented football team in
                South-Zone tournaments three
                times showcasing teamwork,
                discipline, leadership,
                and consistency.
              </p>

            </div>

            {/* BUTTON */}
            <motion.a
              href="/certificates/form-3-certificate.pdf"
              target="_blank"
              whileHover={{ x: 3 }}
              className="
                flex
                items-center
                gap-2
                text-btn-color
                font-semibold
                mt-6
                text-sm
              "
            >

              View Certificate

              <FiExternalLink size={18} />

            </motion.a>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Certifications;