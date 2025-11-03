"use client";
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { PuzzlePieceIcon } from "@heroicons/react/20/solid";
import { NewspaperIcon } from "@heroicons/react/20/solid";
import { ShareIcon } from "@heroicons/react/20/solid";
import { SpeakerWaveIcon } from "@heroicons/react/20/solid";
import ReactAudioPlayer from "react-audio-player";
import { Button } from "@material-tailwind/react";
import Link from "next/link";

const boxTitre = {
  visible: { opacity: 1, transition: { duration: 1, delay: 1 } },
  hidden: { opacity: 1 },
};

const BoxTitre = () => {
  const control = useAnimation();
  const [ref, inView] = useInView();
  useEffect(() => {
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

const Boxjeux = () => {
  const control = useAnimation();
  const [ref, inView] = useInView();
  useEffect(() => {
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

const Boxateliers = () => {
  const control = useAnimation();
  const [ref, inView] = useInView();
  useEffect(() => {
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

const BoxEmc = () => {
  const control = useAnimation();
  const [ref, inView] = useInView();
  useEffect(() => {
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
            <Link href="enmodecarriere">
              {" "}
              <img
                className="z-10 rounded-xl hover:cursor-pointer hover:opacity-50 md:mt-24 sm:mt-0 mb-4"
                src="./emcVisu.png"
              />
            </Link>
          </motion.div>
          <motion.div
            whileHover={{ scale: 0.92 }}
            whileTap={{ scale: 0.9, borderRadius: "100%" }}
          >
            <Link target="_blank" href="./ecorientationPresentation.pdf">
              <img className="rounded-xl" src="./ecorientation.png" />
            </Link>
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
            Avec l'<i>Ecorientation</i>, présentez aux jeunes la RSE de votre
            entreprise pour qu'à vos côtés ils réfléchissent à leur avenir en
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

const Boxcarnets = () => {
  const control = useAnimation();
  const [ref, inView] = useInView();
  useEffect(() => {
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

const Boxpodcasts = () => {
  const control = useAnimation();
  const [ref, inView] = useInView();
  useEffect(() => {
    if (inView) {
      control.start("visible");
    } else {
      control.start("hidden");
    }
  }, [control, inView]);

  return (
    <>
      <div className="flex md:flex-nowrap sm:flex-wrap-reverse md:justify-center gap-14 items-start w-[100%] mt-[4%]">
        <motion.div
          className="justify-items-start md:w-[50%]  sm:w-[100%]"
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <p className="md:mt-6 sm:mt-2 text-useayl">Bande Annonce</p>
          <ReactAudioPlayer
            className="my-2 md:w-[100%] sm:w-[100%]"
            src="BandeAnnonce.mp3"
            autoPlay={false}
            controls
          />
          <p className="md:mt-8 sm:mt-2 text-useayl">Episode 1 - Grandir</p>
          <ReactAudioPlayer
            className="my-2 md:w-[100%] sm:w-[100%]"
            src="Episode1.mp3"
            autoPlay={false}
            controls
          />
          <p className="md:mt-8 sm:mt-2 text-useayl">Episode 2 - Habiter</p>
          <ReactAudioPlayer
            className="my-2 md:w-[100%] sm:w-[100%]"
            src="Episode2.mp3"
            autoPlay={false}
            controls
          />
          <p className="md:mt-8 sm:mt-2 text-useayl">Episode 3 - Construire</p>
          <ReactAudioPlayer
            className="my-2 md:w-[100%] sm:w-[100%]"
            src="Episode3.mp3"
            autoPlay={false}
            controls
          />
        </motion.div>

        <motion.div
          className="md:justify-items-start sm:justify-items-center md:w-[50%] sm:w-auto"
          ref={ref}
          variants={boxTitre}
          initial="hidden"
          animate={control}
        >
          <h1 className=" text-white md:text-left sm:text-center font-bold md:text-[2.8vw] sm:text-[8vw] border-b-2">
            Nos podcasts
          </h1>
          <p className="mt-8 font-light text-white md:text-left sm:text-justify md:text-[1.5vw] leading-normal sm:text-[5vw]">
            <i>La vie des autres</i> est une série d’ateliers d’écriture
            invitant les élèves à enrichir leur connaissance du monde du travail
            en s’inspirant de l’expérience de leurs aînés.
          </p>
          <span className="text-white flex justify-center mt-4 sm:mb-4">
            <SpeakerWaveIcon className="h-14 w-14" />
          </span>
        </motion.div>
      </div>
    </>
  );
};

export default function Outils() {
  return (
    <>
      <div className="md:mx-[10%] sm:mx-[3%] md:mt-0 sm:mt-[8%]">
        <BoxTitre />
        <section className=" rounded-2xl bg-useabl mt-10 md:p-8 sm:p-2 overflow-hidden">
          <Boxjeux/>
          <Boxateliers/>
          <BoxEmc />
          <Boxcarnets/>
          <Boxpodcasts/>
        </section>
        <section className="flex md:flex-row sm:flex-col mt-20 justify-center bg-white rounded-2xl md:mx-32 md:my-24 sm:mb-24 md:px-16 py-10 md:-rotate-[3.4deg] sm:rotate-0 sm:px-2 sm:py-6">
          <div className="md:text-left sm:text-center text-useabl md:w-[80%] sm:w-[100%]">
            <h1 className="font-medium md:text-left sm:text-center md:text-[2vw] sm:text-[5vw]">
              1élève1stage
            </h1>
            <div className="z-30 md:hidden w-full text-center mt-6 sm:flex sm:justify-center">
              <img className="w-[40%] mx-40" src="./logos/Logo_MS3E.png" />
            </div>
            <p className=" mt-4 md:text-left sm:text-justify md:text-[1.3vw] sm:text-[3vw] md:pr-12 sm:px-4">
              Notre partenaire du ministère de l’Éducation nationale, de
              l'Enseignement supérieur et de la Recherche a développé la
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
              <motion.div
                whileHover={{ scale: 0.92 }}
                className="bg-useabl hover:bg-useayl mt-4 md:p-2"
              >
                Découvrez la plateforme
              </motion.div>
            </a>
          </div>
          <div className="z-30 md:block md:rotate-12 sm:rotate-0 w-[40%] text-center mt-16 sm:hidden">
            <img src="./logos/unEleveUnStage.png" />
          </div>
        </section>
      </div>
    </>
  );
}
