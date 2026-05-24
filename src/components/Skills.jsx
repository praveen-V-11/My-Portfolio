// Skills.jsx

import {
  FaReact,
  FaPython,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";

import { MdWork } from "react-icons/md";

import { motion } from "framer-motion";

const Skills = () => {
  return (
    <section
      id="skills"
      className="
        pb-45
        pt-30
        snap-start
        flex
        justify-center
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
          gap-8
          md:gap-10
          justify-between
          w-full
        "
      >

        {/* LEFT SECTION */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2"
        >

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
            "
          >
            Technical{" "}

            <span className="text-btn-color">
              Skills
            </span>

          </motion.h1>

          {/* SKILLS */}
          <div className="mt-8 space-y-6">

            {[
              {
                icon: <FaReact className="text-btn-color" size={22} />,
                name: "React Js",
                percent: "90%",
                width: "90%",
              },
              {
                icon: <SiJavascript className="text-btn-color" size={22} />,
                name: "JavaScript",
                percent: "88%",
                width: "88%",
              },
              {
                icon: <SiTailwindcss className="text-btn-color" size={22} />,
                name: "Tailwind CSS",
                percent: "92%",
                width: "92%",
              },
              {
                icon: <FaPython className="text-btn-color" size={22} />,
                name: "Python",
                percent: "80%",
                width: "80%",
              },
            ].map((skill, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
              >

                <div className="flex justify-between items-center">

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3"
                  >

                    {skill.icon}

                    <h2 className="text-white text-lg font-semibold">
                      {skill.name}
                    </h2>

                  </motion.div>

                  <p className="text-btn-color font-bold">
                    {skill.percent}
                  </p>

                </div>

                {/* BAR */}
                <div
                  className="
                    w-full
                    bg-[#111827]
                    h-2
                    rounded-full
                    mt-3
                    overflow-hidden
                  "
                >

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.width }}
                    transition={{ duration: 1.5 }}
                    viewport={{ once: true }}
                    className="
                      bg-gradient-to-r
                      from-green-400
                      to-green-300
                      h-2
                      rounded-full
                    "
                  />

                </div>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* RIGHT SECTION */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2"
        >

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
            "
          >
            Work{" "}

            <span className="text-btn-color">
              Experience
            </span>

          </motion.h1>

          {/* EXPERIENCE */}
          <div className="mt-8">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{
                y: -4,
              }}
              className="
                bg-[#0d1540]
                p-5
                rounded-3xl
                flex
                items-center
                gap-4
              "
            >

              <motion.div
                whileHover={{
                  rotate: 10,
                  scale: 1.1,
                }}
                className="
                  bg-black
                  p-4
                  rounded-2xl
                "
              >

                <MdWork
                  className="text-btn-color"
                  size={28}
                />

              </motion.div>

              <div>

                <h2 className="text-white text-xl sm:text-2xl font-bold">
                  Frontend Developer
                </h2>

                <div
                  className="
                    flex
                    flex-col
                    sm:flex-row
                    gap-1
                    sm:gap-4
                    mt-2
                  "
                >

                  <p className="text-gray-400 text-sm">
                    React / Tailwind CSS
                  </p>

                  <p className="text-gray-400 text-sm">
                    2026 - Present
                  </p>

                </div>

              </div>

            </motion.div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Skills;