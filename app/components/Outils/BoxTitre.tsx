import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";
import { boxTitre } from "./Outil";

const BoxTitre = () => {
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
      <motion.div
        className="boxTitre"
        ref={ref}
        variants={boxTitre}
        initial="hidden"
        animate={control}
      >
        <h1 className="text-useabl font-bold md:text-[3.5vw] sm:text-[8vw] md:text-left sm:text-center ">
          Nos outils
        </h1>
        <p className="text-white font-light  md:text-[1.7rem] md:leading-normal sm:text-[7vw] sm:leading-[9vw] sm:pt-2 md:mx-0 sm:mx-4 md:text-left md:w-[74%] sm:w-auto">
          On imagine des jeux de société, des podcasts, carnets et ateliers
          pédagogiques qui nous apprennent à écouter les autres, à développer
          son esprit critique et exprimer une opinion. Autant de savoir-être
          dont nous avons besoin pour travailler et vivre en société.
        </p>
      </motion.div>
    </>
  );
};

export default BoxTitre;
