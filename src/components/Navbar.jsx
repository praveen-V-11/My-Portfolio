import React, { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {

  const [openmenu, setopenmenu] = useState(false);

  return (

    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="
        w-full
        px-4
        pt-4
        relative
        z-50
      "
    >

      {/* CONTAINER */}
      <div
        className="
          max-w-7xl
          mx-auto
          bg-[#071329]/80
          backdrop-blur-md
          border
          border-gray-800
          rounded-2xl
          px-5
          py-4
          shadow-lg
        "
      >

        <div className="flex justify-between items-center">

          {/* LOGO */}
          <motion.h1
            whileHover={{
              scale: 1.03,
            }}
            className="
              text-white
              text-3xl
              font-extrabold
              capitalize
            "
          >

            PORTFOLIO

            <span className="text-btn-color">
              .
            </span>

          </motion.h1>

          {/* DESKTOP MENU */}
          <div
            className="
              hidden
              lg:flex
              justify-between
              gap-10
              text-sm
              items-center
              text-white
            "
          >

            {[
              {
                name: "Education",
                link: "#education",
              },
              {
                name: "Certifications",
                link: "#certification",
              },
              {
                name: "About",
                link: "#about",
              },
              {
                name: "Skills",
                link: "#skills",
              },
              {
                name: "Projects",
                link: "#project",
              },
            ].map((item, index) => (

              <motion.a
                key={index}
                whileHover={{
                  y: -3,
                }}
                href={item.link}
                className="
                  relative
                  group
                  cursor-pointer
                "
              >

                {item.name}

                <span
                  className="
                    absolute
                    left-0
                    -bottom-2
                    w-0
                    h-[2px]
                    bg-green-400
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                ></span>

              </motion.a>

            ))}

            {/* CONTACT BUTTON */}
            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                bg-btn-color
                px-6
                py-3
                rounded-2xl
                font-semibold
              "
            >

              Contact Me

            </motion.a>

          </div>

          {/* MOBILE MENU */}
          <div className="lg:hidden">

            {/* MENU BUTTON */}
            <motion.button
              whileTap={{
                scale: 0.9,
              }}
              onClick={() => setopenmenu(true)}
            >

              <FiMenu
                color="white"
                size={30}
              />

            </motion.button>

            {/* MOBILE MENU */}
            <AnimatePresence>

              {

                openmenu && (

                  <motion.div

                    initial={{ x: "100%" }}

                    animate={{ x: 0 }}

                    exit={{ x: "100%" }}

                    transition={{ duration: 0.4 }}

                    className="
                      fixed
                      inset-0
                      w-screen
                      h-screen
                      overflow-y-auto
                      overflow-hidden
                      bg-[#071329]
                      text-white
                      z-[999]
                      p-6
                      flex
                      flex-col
                    "
                  >

                    {/* TOP */}
                    <div className="flex justify-between items-center">

                      <h1
                        className="
                          text-3xl
                          font-extrabold
                        "
                      >

                        PORTFOLIO

                        <span className="text-btn-color">
                          .
                        </span>

                      </h1>

                      {/* CLOSE BUTTON */}
                      <motion.button

                        whileTap={{
                          scale: 0.9,
                        }}

                        onClick={() => setopenmenu(false)}

                      >

                        <IoClose size={35} />

                      </motion.button>

                    </div>

                    {/* MENU ITEMS */}
                    <div
                      className="
                        flex
                        flex-col
                        gap-8
                        mt-12
                        text-xl
                        font-semibold
                      "
                    >

                      {[
                        {
                          name: "Education",
                          link: "#education",
                        },
                        {
                          name: "Certifications",
                          link: "#certification",
                        },
                        {
                          name: "About",
                          link: "#about",
                        },
                        {
                          name: "Skills",
                          link: "#skills",
                        },
                        {
                          name: "Projects",
                          link: "#project",
                        },
                      ].map((item, index) => (

                        <motion.a

                          key={index}

                          initial={{ opacity: 0, x: 20 }}

                          animate={{ opacity: 1, x: 0 }}

                          transition={{ delay: index * 0.1 }}

                          href={item.link}

                          onClick={() => setopenmenu(false)}

                          className="
                            relative
                            w-fit
                            group
                          "
                        >

                          {item.name}

                          <span
                            className="
                              absolute
                              left-0
                              -bottom-2
                              w-0
                              h-[2px]
                              bg-green-400
                              transition-all
                              duration-300
                              group-hover:w-full
                            "
                          ></span>

                        </motion.a>

                      ))}

                      {/* CONTACT */}
                      <motion.a

                        href="#contact"

                        onClick={() => setopenmenu(false)}

                        initial={{ opacity: 0, y: 20 }}

                        animate={{ opacity: 1, y: 0 }}

                        transition={{ delay: 0.6 }}

                        whileHover={{
                          scale: 1.03,
                        }}

                        whileTap={{
                          scale: 0.95,
                        }}

                        className="
                          bg-btn-color
                          py-4
                          rounded-xl
                          font-bold
                          mt-5
                          text-center
                          block
                        "
                      >

                        Contact Me

                      </motion.a>

                    </div>

                  </motion.div>

                )

              }

            </AnimatePresence>

          </div>

        </div>

      </div>

    </motion.nav>

  );

}