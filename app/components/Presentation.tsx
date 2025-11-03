"use client";

import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Boxpresentation = () => {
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
        {...({
          className: "boxTitre md:mt-[3%] md:mx-[10%] sm:mx-2 sm:my-0",
          ref,
          variants: {
            visible: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } },
            hidden: { opacity: 0 },
          },
          initial: "hidden",
          animate: control,
        } as React.ComponentProps<typeof motion.div>)}
      >
        <div className="bg-useabl rounded-3xl flex justify-between items-end">
          <div className="p-[5%] md:w-[70%] sm:w-[100%]">
            <h1 className="text-white font-bold md:text-[3.5vw] lg:text-left sm:text-center sm:text-[8vw]">
              {`L'association`}
            </h1>
            <p className="text-white font-light md:tracking-wide md:text-[1.7rem] md:leading-normal py-6 sm:text-[6vw] sm:leading-[7vw] md:text-left sm:text-left sm:tracking-normal">
              Des fondateurs de l’association à ses bénévoles en passant par les
              salariés qui œuvrent à son bon fonctionnement, nous rencontrons
              chaque semaine des élèves à qui nous présentons un monde
              professionnel en perpétuelle évolution.
              <br />
              <br />
              Grâce au soutien de l’État et des collectivités, en bénéficiant du
              mécénat financier et du versement de la taxe d’apprentissage des
              entreprises, on œuvre pour construire une société plus responsable
              où l’activité professionnelle favorise la solidarité.
            </p>
          </div>
          <div className="w-[30%] mr-[10%] sm:hidden md:block">
            <img src="./carte.png"></img>
          </div>
        </div>
      </motion.div>
    </>
  );
};

const Presentation = () => {
  return (
    <>
      <div className="">
        <Boxpresentation />
      </div>
      <a
        href="#actions"
        className="hidden flex-wrap sm:justify-center items-center group px-5 mt-10 scroll-smooth"
        target=""
        rel="noopener noreferrer"
      >
        <span className=" text-useabl scroll-smooth "></span>
      </a>
    </>
  );
};

export default Presentation;
