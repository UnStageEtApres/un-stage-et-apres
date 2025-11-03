import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";
import { SpeakerWaveIcon } from "@heroicons/react/20/solid";
import ReactAudioPlayer from "react-audio-player";
import { boxTitre } from "./Outil";

const Boxpodcast = () => {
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

export default Boxpodcast;