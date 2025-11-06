import React from "react";
import { useInView } from "react-intersection-observer";
import { motion, useAnimation } from "framer-motion";
import { boxTitre } from "./Outil";
import { NewspaperIcon } from "@heroicons/react/20/solid";

// Helper function to handle image paths with basePath
const getImagePath = (imageName: string) => {
  const basePath = process.env.NODE_ENV === 'production' ? '/app2test' : '';
  return `${basePath}/${imageName}`;
};

// Helper function to handle route paths with basePath
const getRoutePath = (route: string) => {
  const basePath = process.env.NODE_ENV === 'production' ? '/app2test' : '';
  return `${basePath}${route}`;
};

const BoxEmc = () => {
  const control = useAnimation();
  const [ref, inView] = useInView();
  React.useEffect(() => {
    if (inView) {
      control.start("visible");
    } else {
      control.start("visible");
    }
  }, [control, inView]);
  return (
    <>
      <div className="flex md:flex-nowrap sm:flex-wrap-reverse justify-center w-[100%] gap-14 md:mt-[3%] sm:mt-[10%]">
        <motion.div
          className="carnetsLeft justify-items-start md:w-[50%] sm:w-auto "
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <motion.div
            whileHover={{ scale: 0.92 }}
            whileTap={{ scale: 0.9, borderRadius: "100%" }}
          >
            <a href={getRoutePath("/EnModeCarriere")}>
              {" "}
              <img
                className="z-10 rounded-xl hover:cursor-pointer hover:opacity-50 md:mt-24 sm:mt-0 mb-4"
                src={getImagePath("emcVisu.png")}
                alt="En Mode Carrière Visuel"
              />
            </a>
          </motion.div>
          <motion.div
            whileHover={{ scale: 0.92 }}
            whileTap={{ scale: 0.9, borderRadius: "100%" }}
          >
            <a target="_blank" href="./ecorientationPresentation.pdf">
              <img className="rounded-xl hover:opacity-50" src={getImagePath("ecorientation.png")} alt="Ecorientation" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="carnetsLeft justify-items-start md:w-[50%] sm:w-auto"
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <h1 className=" text-white md:text-left sm:text-center font-bold md:text-[2.8vw] sm:text-[8vw] border-b-2">
            Nos parcours
          </h1>
          <p className="mt-8 font-light text-white md:text-left sm:text-justify md:text-[1.5vw] leading-normal sm:text-[5vw]">
            Plongez au cœur de l’action avec l’atelier <br />
            <i>En Mode Carrière</i> en proposant aux jeunes de réfléchir à leur
            orientation en faisant le lien entre passion, scolarité et réussite
            professionnelle.
          </p>
          <p className="md:mt-14 sm:mt-4 font-light text-white md:text-left sm:text-justify md:text-[1.5vw] leading-normal sm:text-[5vw]">
            Avec {`l'`}<i>Ecorientation</i>, présentez aux jeunes la RSE de votre
            entreprise pour {`qu'à`} vos côtés ils réfléchissent à leur avenir en
            pensant à celui de la planète.
          </p>
          <span className="text-white flex justify-center mt-4 sm:mb-10">
            <NewspaperIcon className="h-14 w-14" />
          </span>
        </motion.div>
      </div>
    </>
  );
};

export default BoxEmc;
