import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";

const boxTexte = {
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } },
  hidden: { opacity: 1 },
};

export const BoxTexteUn = () => {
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
      <motion.div
        className="boxTexte h-full"
        ref={ref}
        variants={boxTexte}
        initial="hidden"
        animate={control}
      >
        <p className="md:text-white sm:text-useabl font-light md:text-[2rem] md:leading-normal sm:text-[7vw] sm:leading-[9vw] leading-tight tracking-tight md:pt-0 sm:pt-2 md:mx-0 sm:mx-4 ">
          En organisant des{" "}
          <span className="text-useabl font-bold">
            stages d’observation de qualité{" "}
          </span>
          dans les secteurs public et privé mais aussi en animant des ateliers
          pédagogiques au collège, nous faisons se rencontrer élèves et
          professionnels pour ensemble bâtir une société où le monde du travail
          est un puissant vecteur d’inclusion.
        </p>
      </motion.div>
    </>
  );
};

export const BoxTexteDeux = () => {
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
      <motion.div
        className="boxTexte h-full w-auto"
        ref={ref}
        variants={boxTexte}
        initial="hidden"
        animate={control}
      >
        <p className="text-useabl font-light md:text-[2rem] md:leading-normal sm:text-[7vw] sm:leading-[9vw] leading-tight tracking-tight md:pt-0 sm:pt-2 md:mx-0 sm:mx-4 text-left">
          On accompagne les collégiens en situation de décrochage scolaire et
          leur proposons des sessions de découverte du monde professionnel pour
          les aider à mieux comprendre l’importance de leur scolarité.
        </p>
      </motion.div>
    </>
  );
};
