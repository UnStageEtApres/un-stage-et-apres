"use client";

import { RocketLaunchIcon } from "@heroicons/react/20/solid";
import { motion } from "framer-motion";
import { animated } from "@react-spring/web";

const Intro = () => {
  return (
       <>
      <div className=" w-[65%] bottom-0 absolute md:block sm:hidden ">
        <animated.div>
          <img src="./imageUn.png"></img>
        </animated.div>
      </div>
      <div className="relative w-auto md:text-right sm:text-center sm:justify-center md:mr-[8%] sm:px-6 sm:pt-0">
       <motion.div>
        <h1 className="active md:text-[4vw] font-bold pb-6 sm:text-[8vw]">
          Un Stage Et Après
        </h1>
        <p className=" text-white font-light md:text-[3rem] md:leading-[3.5vw] sm:text-[9vw] sm:leading-[12vw]">
          Depuis 2010, notre responsabilité <br />
          est d’aider la jeunesse à découvrir
          <br /> le monde du travail.
        </p>

        <a
          href="#presentation"
          className=" flex flex-wrap md:justify-end sm:justify-center items-center group px-5"
          target=""
          rel="noopener noreferrer"
        >
          <span className="pr-4 pt-6 text-white md:text-[1.1rem] sm:text-[4vw] md:w-[20%] sm:w-[100%]">
            Découvrez {`l'`}association
          </span>
          <span className="mt-8 transition ease-in-out delay-150 active hover:rotate-[135deg] hover:text-white duration-300 scroll-smooth ">
            <RocketLaunchIcon className="h-16 w-16 " />
          </span>
        </a>
      </motion.div>
      </div>
    </>
  );
}

export default Intro;