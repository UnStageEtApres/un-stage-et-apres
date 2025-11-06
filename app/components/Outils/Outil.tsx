"use client";
import React from "react";
import { motion } from "framer-motion";
import BoxTitre from "./BoxTitre";
import Boxjeux from "./BoxJeux";
import Boxatelier from "./BoxAtelier";
import BoxEmc from "./BoxEmc";
import Boxpodcast from "./BoxPodcast";
import Boxcarnet from "./BoxCarnet";

// Get base path for images
const getImagePath = (imageName: string) => {
  const basePath = process.env.NODE_ENV === 'production' ? '/app2test' : '';
  return `${basePath}/${imageName}`;
};

export const boxTitre = {
  visible: { opacity: 1, transition: { duration: 1, delay: 1 } },
  hidden: { opacity: 1 },
};


export default function Outils() {
  return (
    <>
      <div className="md:mx-[10%] sm:mx-[3%] md:mt-0 sm:mt-[8%]">
        <BoxTitre />
        <section className=" rounded-2xl bg-useabl mt-10 md:p-8 sm:p-2 overflow-hidden">
          <Boxjeux />
          <Boxatelier />
          <BoxEmc />
          <Boxcarnet />
          <Boxpodcast />
        </section>
        <section className="flex md:flex-row sm:flex-col mt-20 justify-center bg-white rounded-2xl md:mx-32 md:my-24 sm:mb-24 md:px-16 py-10 md:-rotate-[3.4deg] sm:rotate-0 sm:px-2 sm:py-6">
          <div className="md:text-left sm:text-center text-useabl md:w-[80%] sm:w-[100%]">
            <h1 className="font-medium md:text-left sm:text-center md:text-[2vw] sm:text-[5vw]">
              1élève1stage
            </h1>
            <div className="z-30 md:hidden w-full text-center mt-6 sm:flex sm:justify-center">
              <img className="w-[40%] mx-40" src="./logos/Logo_MS3E.png" alt="Logo MS3E" />
            </div>
            <p className=" mt-4 md:text-left sm:text-justify md:text-[1.3vw] sm:text-[3vw] md:pr-12 sm:px-4">
              Notre partenaire du ministère de l’Éducation nationale, de
              {`l'`}Enseignement supérieur et de la Recherche a développé la
              plateforme nationale{" "}
              <a
                className="font-bold hover:text-useayl"
                href="https://www.1eleve1stage.education.gouv.fr"
                target="_blank"
              >
                www.1eleve1stage.education.gouv.fr
              </a>
              , qui recense une grande diversité d’offres de stages
              d’observation dans le secteur public et privé, à destination des
              élèves en classe de 4ème, 3ème, et 2nde générale et technologique.
            </p>
            <a
              href="https://www.1eleve1stage.education.gouv.fr"
              target="_blank"
            >
              <motion.button
                whileHover={{ scale: 0.92 }}
                className="bg-useabl hover:bg-useayl mt-4 md:p-2 rounded-md text-white font-medium transition-colors"
              >
                Découvrez la plateforme
              </motion.button>
            </a>
          </div>
          <div className="z-30 md:block md:rotate-12 sm:rotate-0 w-[40%] text-center mt-16 sm:hidden">
            <img src={getImagePath("unEleveUnStage.png")} alt="Un Élève Un Stage" />
          </div>
        </section>
      </div>
    </>
  );
}
