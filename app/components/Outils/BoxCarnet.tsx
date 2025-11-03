import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";
import { boxTitre } from "./Outil";
import { NewspaperIcon } from "@heroicons/react/20/solid";

const Boxcarnet = () => {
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
      <div className=" flex md:flex-nowrap sm:flex-wrap md:justify-center items-start w-[100%] gap-14 md:mt-[3%] sm:mt-[10%]">
        <motion.div
          className="carnetsLeft justify-items-end md:w-[50%] sm:w-auto"
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <h1 className=" text-white md:text-right sm:text-center font-bold md:text-[2.8vw] sm:text-[8vw] border-b-2">
            Les carnets
          </h1>
          <p className="mt-8 font-light text-white md:text-right sm:text-justify md:text-[1.5vw] leading-normal sm:text-[5vw]">
            Nos carnets sont des concentrés d’informations, de jeux et
            d’activités pédagogiques à lire et partager. Ils sont à destination
            des élèves, de leurs enseignants mais également des professionnels
            qui s’engagent à nos côtés. <br />
            <br /> Cliquez sur un carnet pour le télécharger !
          </p>

          <span className="text-white flex justify-center mt-4 sm:mb-10">
            <NewspaperIcon className="h-14 w-14" />
          </span>
        </motion.div>
        <motion.div
          className="md:justify-items-start md:w-[50%] sm:justify-items-center sm:w-auto"
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <div className="flex flex-wrap md:gap-4 sm:gap-2 md:justify-start sm:justify-center w-[100%]">
            <motion.div
              className="md:w-[33%] sm:w-[45%]"
              ref={ref}
              variants={boxTitre}
              initial="hidden"
              animate={control}
              whileHover={{ scale: 0.9 }}
              whileTap={{ scale: 0.9, borderRadius: "100%" }}
            >
              <a href="./VersLinfiniEtauDela.pdf" target="_blanck" className="">
                <div className="hover:cursor-pointer">
                  <img className="rounded-lg" src="/VIAD.jpg" />
                </div>
              </a>
            </motion.div>
            <motion.div
              className="md:w-[33%] sm:w-[45%]"
              ref={ref}
              variants={boxTitre}
              initial="hidden"
              animate={control}
              whileHover={{ scale: 0.9 }}
              whileTap={{ scale: 0.9, borderRadius: "100%" }}
            >
              <a href="./RienNeSertDeCourir.pdf" target="_blanck" className="">
                <div className="hover:cursor-pointer">
                  <img className="rounded-lg" src="/RSC.jpg" />
                </div>
              </a>
            </motion.div>
            <motion.div
              className="md:w-[33%] sm:w-[45%]"
              ref={ref}
              variants={boxTitre}
              initial="hidden"
              animate={control}
              whileHover={{ scale: 0.9 }}
              whileTap={{ scale: 0.9, borderRadius: "100%" }}
            >
              <a href="./CarnetStagePro.pdf" target="_blanck" className="">
                <div className="hover:cursor-pointer">
                  <img className="rounded-lg" src="/CarnetStagePro.jpg" />
                </div>
              </a>
            </motion.div>
            <motion.div
              className="md:w-[33%] sm:w-[45%]"
              ref={ref}
              variants={boxTitre}
              initial="hidden"
              animate={control}
              whileHover={{ scale: 0.9 }}
              whileTap={{ scale: 0.9, borderRadius: "100%" }}
            >
              <a
                href="./CarnetStageServicePublique.pdf"
                target="_blanck"
                className=""
              >
                <div className="hover:cursor-pointer">
                  <img
                    className="rounded-lg"
                    src="/CarnetStageServicePublique.jpg"
                  />
                </div>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Boxcarnet;