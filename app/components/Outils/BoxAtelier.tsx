import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";
import { boxTitre } from "./Outil";
import { ShareIcon } from "@heroicons/react/20/solid";

const BoxAteliers = () => {
  const control = useAnimation();
  const [ref, inView] = useInView();
  React.useEffect(() => {
    if (inView) {
      control.start("visible");
    } else {
      control.start("hidden");
    }
  }, [control, inView]);
  return (
    <>
      <div className="flex md:flex-nowrap sm:flex-wrap justify-center w-[100%] gap-14 md:mt-[3%] sm:mt-[10%]">
        <motion.div
          className="jeuxLeft md:w-[50%]"
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <h1 className=" text-white md:text-right sm:text-center font-bold md:text-[2.8vw] sm:text-[8vw] border-b-2">
            Nos ateliers
          </h1>
          <p className="mt-8 font-light text-white md:text-right sm:text-justify md:text-[1.5vw] leading-normal sm:text-[5vw] md:pr-[0%]">
            Chaque semaine, nous organisons la rencontre entre élèves et
            salariés, au collège ou en entreprise, et présentons le monde du
            travail via sa responsabilité sociale pour construire une société où
            l’activité professionnelle favorise la solidarité.
          </p>
          <span className="text-white flex justify-center mt-4 sm:mb-0">
            <ShareIcon className="h-14 w-14" />
          </span>
        </motion.div>

        <motion.div
          className="jeuxRight md:w-[80%] sm:w-auto"
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <div className=" flex flex-wrap gap-4 justify-start items-start w-[100%]">
            <img
              className="md:w-[45%] rounded-xl sm:w-auto"
              src="/Atelier1.jpg"
            />
            <img
              className="w-[50%] mt-10  rounded-xl md:flex sm:hidden"
              src="/Atelier2.jpg"
            />
            <img
              className="w-[45%] -mt-[38%] rounded-xl md:flex sm:hidden"
              src="/Atelier3.jpg"
            />
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default BoxAteliers;
