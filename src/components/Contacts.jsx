import {
  MdEmail,
  MdPhone,
  MdLocationOn,
} from "react-icons/md";

import { FaLinkedin } from "react-icons/fa";

import { motion } from "framer-motion";

import { useState } from "react";

import emailjs from "@emailjs/browser";

const Contact = () => {

  const [formData, setFormData] = useState({
    email: "",
    message: "",
  });

  const sendEmail = (e) => {

    e.preventDefault();

    emailjs.send(

      "service_l7rxnbi",

      "template_34qp9ts",

      {
        from_email: formData.email,
        message: formData.message,
      },

      "rOO9myR0eqqy_CmKr"

    )

    .then(() => {

      alert("Message Sent Successfully");

      setFormData({
        email: "",
        message: "",
      });

    })

    .catch(() => {

      alert("Failed to Send Message");

    });

  };

  return (

    <>

      <div
        id="contact"
        className="
          container
          mx-auto
          p-5
          min-h-screen
        "
      >

        {/* HEADING */}
        <motion.div

          initial={{ opacity: 0, y: 50 }}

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
              lg:text-5xl
              font-bold
            "
          >

            Let's Connect.

          </h1>

          <div
            className="
              w-28
              h-1
              bg-btn-color
              mx-auto
              rounded-full
              mt-4
            "
          ></div>

        </motion.div>

        {/* MAIN CONTENT */}
        <div
          className="
            flex
            flex-col
            lg:flex-row
            justify-between
            gap-10
            mt-16
          "
        >

          {/* LEFT SECTION */}
          <motion.div

            initial={{ x: -100, opacity: 0 }}

            whileInView={{ x: 0, opacity: 1 }}

            transition={{ duration: 1 }}

            viewport={{ once: true }}

            className="w-full lg:w-1/2"
          >

            <motion.p

              initial={{ opacity: 0, y: 40 }}

              whileInView={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.8 }}

              viewport={{ once: true }}

              className="
                text-gray-400
                text-base
                leading-8
              "
            >

              I’m always open to discussing new
              projects, creative ideas, frontend
              development opportunities, and
              collaborations.

            </motion.p>

            {/* CONTACT ITEMS */}
            <div className="mt-10 space-y-8">

              {/* EMAIL */}
              <div className="flex items-start gap-4">

                <MdEmail
                  className="text-btn-color mt-1"
                  size={24}
                />

                <div>

                  <h2 className="text-white text-xl font-semibold">
                    Email
                  </h2>

                  <p className="text-gray-400 mt-1 text-sm">
                    praveens00711@gmail.com
                  </p>

                </div>

              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4">

                <MdPhone
                  className="text-btn-color mt-1"
                  size={24}
                />

                <div>

                  <h2 className="text-white text-xl font-semibold">
                    Phone
                  </h2>

                  <p className="text-gray-400 mt-1 text-sm">
                    +91 8296603168
                  </p>

                </div>

              </div>

              {/* LINKEDIN */}
              <div className="flex items-start gap-4">

                <FaLinkedin
                  className="text-btn-color mt-1"
                  size={24}
                />

                <div>

                  <h2 className="text-white text-xl font-semibold">
                    LinkedIn
                  </h2>

                  <a
                    href="https://www.linkedin.com/in/praveenbca11"
                    target="_blank"
                    className="
                      text-gray-400
                      mt-1
                      text-sm
                      break-all
                    "
                  >

                    linkedin.com/in/praveenbca11

                  </a>

                </div>

              </div>

              {/* LOCATION */}
              <div className="flex items-start gap-4">

                <MdLocationOn
                  className="text-btn-color mt-1"
                  size={24}
                />

                <div>

                  <h2 className="text-white text-xl font-semibold">
                    Location
                  </h2>

                  <p className="text-gray-400 mt-1 text-sm">
                    Bangalore, India
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT SECTION */}
          <motion.div

            initial={{ x: 100, opacity: 0 }}

            whileInView={{ x: 0, opacity: 1 }}

            transition={{ duration: 1 }}

            viewport={{ once: true }}

            className="w-full lg:w-1/2"
          >

            <form
              onSubmit={sendEmail}

              className="
                bg-[#1b2438]
                p-5
                sm:p-6
                rounded-3xl
              "
            >

              {/* EMAIL INPUT */}
              <div>

                <label className="text-white font-semibold text-sm">
                  Email
                </label>

                <input

                  type="email"

                  required

                  value={formData.email}

                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }

                  placeholder="your@email.com"

                  className="
                    w-full
                    bg-[#374151]
                    text-white
                    px-5
                    py-3
                    rounded-xl
                    mt-3
                    outline-none
                    text-sm
                  "
                />

              </div>

              {/* MESSAGE */}
              <div className="mt-6">

                <label className="text-white font-semibold text-sm">
                  Message
                </label>

                <textarea

                  rows="5"

                  required

                  value={formData.message}

                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }

                  placeholder="Tell me about your project..."

                  className="
                    w-full
                    bg-[#374151]
                    text-white
                    px-5
                    py-4
                    rounded-xl
                    mt-3
                    outline-none
                    resize-none
                    text-sm
                  "
                ></textarea>

              </div>

              {/* BUTTON */}
              <motion.button

                type="submit"

                whileHover={{
                  scale: 1.03,
                }}

                whileTap={{
                  scale: 0.95,
                }}

                className="
                  w-full
                  bg-btn-color
                  text-white
                  py-3
                  rounded-xl
                  font-bold
                  text-base
                  mt-6
                "
              >

                Send Message

              </motion.button>

            </form>

          </motion.div>

        </div>

      </div>

    </>

  );
};

export default Contact;