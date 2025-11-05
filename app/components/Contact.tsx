"use client";

import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  AiFillYoutube,
  AiOutlineInstagram,
  AiFillLinkedin,
} from "react-icons/ai";

const fadeInVariants = {
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } },
  hidden: { opacity: 0 },
};

const socialLinks = [
  {
    href: "https://www.instagram.com/useaparis/",
    icon: AiOutlineInstagram,
    label: "Instagram",
  },
  {
    href: "https://www.linkedin.com/company/un-stage-et-apr-s/?viewAsMember=true",
    icon: AiFillLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://www.youtube.com/@unstageetapres/featured",
    icon: AiFillYoutube,
    label: "YouTube",
  },
];

const Contact = () => {
  const control = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true });

  React.useEffect(() => {
    if (inView) {
      control.start("visible");
    }
  }, [control, inView]);

  return (
    <motion.div
      ref={ref}
      variants={fadeInVariants}
      initial="hidden"
      animate={control}
      className="md:mt-[2%] md:mx-[10%] sm:mx-0"
    >
      <div className="md:p-[5%] sm:p-0 w-full">
        {/* Title */}
        <h1 className="text-useabl font-bold md:text-[3.5vw] md:text-left sm:text-center sm:text-[8vw]">
          Contacts
        </h1>

        {/* Contact Information Grid */}
        <div className="flex items-start md:flex-nowrap sm:flex-wrap md:justify-start sm:justify-center text-white w-full font-light tracking-wide md:text-[1.5vw] md:leading-normal md:py-24 sm:py-12 sm:text-[5vw] sm:leading-[6.3vw] gap-24">
          {/* Address Section */}
          <div className="md:w-[33%] sm:w-[80%]">
            <p className="font-bold">Un Stage Et Après</p>
            <p>
              18 rue de Varenne
              <br />
              75007 Paris
            </p>
            <p className="border-t-[1px] my-2 py-2">01 43 21 80 48</p>
          </div>

          {/* Social Media Section */}
          <div className="md:w-[33%] sm:w-[80%]">
            <p className="tracking-tight">
              <br />
              Suivez-nous
              <br />
              sur les réseaux sociaux :
            </p>
            <div className="border-t-[1px] my-2 py-4 flex flex-wrap justify-start content-start gap-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    className="basis-10 w-[30%] hover:text-useabl transition-colors"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon className="h-10 w-10" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Newsletter Section (placeholder) */}
          <div className="md:w-[33%] sm:w-[80%]">
            {/* Reserved for future newsletter signup */}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
