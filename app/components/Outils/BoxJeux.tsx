import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";
import { PuzzlePieceIcon } from "@heroicons/react/20/solid";
import { boxTitre } from "./Outil";

const Boxjeux = () => {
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
      <div className="flex md:flex-nowrap sm:flex-wrap-reverse justify-center w-[100%] gap-14 mt-[0%]">
        <motion.div
          className="jeuxLeft md:w-[80%] sm:w-auto"
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <div className="flex flex-wrap gap-4 justify-start items-start w-[100%]">
            <img className="md:w-[45%] rounded-xl sm:w-auto" src="/Jeux1.jpg" />
            <img
              className="w-[50%] mt-10  rounded-xl md:flex sm:hidden"
              src="/Jeux2.jpg"
            />
            <img
              className="w-[45%] -mt-[38%] rounded-xl md:flex sm:hidden"
              src="/Jeux3.jpg"
            />
          </div>
        </motion.div>
        <motion.div
          className="jeuxRight md:w-[50%] sm:w-auto"
          ref={ref}
          variants={boxTitre}
          initial="visible"
          animate={control}
        >
          <h1 className=" text-white md:text-left sm:text-center font-bold md:text-[2.8vw] sm:text-[8vw] border-b-2">
            Les jeux
          </h1>
          <p className="mt-8 font-light text-white md:text-left sm:text-justify md:text-[1.5vw] leading-normal sm:text-[5vw] md:pr-[0%] ">
            Conscients de la valeur de l’échange intergénérationnel et persuadés
            de l’importance d’exprimer soi-même ses choix d’orientation, nous
            créons des jeux de société qui nous apprennent à écouter les autres,
            à développer son esprit critique et exprimer une opinion. Autant de
            savoir-être dont nous avons besoin pour travailler et vivre
            ensemble.
          </p>

          <span className="text-white flex justify-center mt-4 sm:mb-0 ">
            <PuzzlePieceIcon className="h-14 w-14" />
          </span>
        </motion.div>
      </div>
    </>
  );
};

export default Boxjeux;
