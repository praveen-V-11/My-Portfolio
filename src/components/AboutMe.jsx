// About.jsx

import moreaboutimg from "../images/moreaboutimg.png";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="
        min-h-screen
        flex
        items-center
        w-full
        max-w-7xl
        mx-auto
        px-5
        sm:px-6
        md:px-8
        lg:px-10
        overflow-hidden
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
          lg:gap-10
          w-full
        "
      >

        {/* LEFT SECTION */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            w-full
            lg:w-1/2
          "
        >

          {/* HEADING */}
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
              text-white
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-bold
              leading-tight
              text-center
              lg:text-left
            "
          >
            More{" "}

            <span className="text-btn-color">
              About
            </span>{" "}

            Me

          </motion.h1>

          {/* PARAGRAPH */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            viewport={{ once: true }}
            className="
              text-gray-400
              mt-4
              text-sm
              sm:text-base
              leading-7
              text-center
              lg:text-left
            "
          >
            I’m a passionate Frontend Developer focused on building
            modern, responsive, and user-friendly web applications.

            <br />
            <br />

            I specialize in React.js, Tailwind CSS, Redux,
            JavaScript, Python, and Django to build modern
            full stack applications.
          </motion.p>

          {/* STATS */}
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-3
              gap-4
              mt-6
            "
          >

            {[
              { count: "+10", label: "CLIENTS" },
              { count: "+20", label: "PROJECTS" },
              { count: "+2", label: "YEARS" },
            ].map((item, index) => (

              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -4,
                }}
                className="
                  bg-div-color
                  py-5
                  px-5
                  rounded-2xl
                  text-center
                "
              >

                <h2
                  className="
                    text-btn-color
                    text-2xl
                    sm:text-3xl
                    font-bold
                  "
                >
                  {item.count}
                </h2>

                <p
                  className="
                    text-gray-400
                    text-sm
                    mt-2
                  "
                >
                  {item.label}
                </p>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ x: 30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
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
            whileHover={{
              scale: 1.02,
            }}
            src={moreaboutimg}
            alt="about"
            className="
              w-full
              max-w-[260px]
              sm:max-w-[320px]
              md:max-w-[380px]
              lg:max-w-[420px]
              rounded-3xl
              object-cover
            "
          />

        </motion.div>

      </div>
    </section>
  );
};

export default About;