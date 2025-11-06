"use client";

import Link from "next/link";
import { EffetCentre, Effetd, Effetg } from "./Effects";
import { motion } from "framer-motion";
import Player from "./Player";
import Footer from "@/app/footer";

// Get base path for images
const getImagePath = (imageName: string) => {
  const basePath = process.env.NODE_ENV === 'production' ? '/app2test' : '';
  return `${basePath}/${imageName}`;
};

export const EnModeCarriere = () => {
  return (
    <div className="emc flex flex-col">
      {/* Header Logo */}
      <Link
        className="h-40 md:w-80 md:p-12 sm:w-[60%] sm:p-4"
        href="https://www.unstageetapres.fr"
      >
        <img src={getImagePath("useaBleu.svg")} alt="USEA Logo" />
      </Link>

        <section className="emcDeux">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            <img
              className="md:w-[39%] float-right md:mr-[6%] md:mt-[8%] sm:mr-4 sm:w-[80%] sm:mt-10"
              src={getImagePath("emcTitre.svg")}
              alt="En Mode Carrière"
            />
          </motion.div>

          <motion.div
            initial={{ x: -900 }}
            animate={{ x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="md:w-[40%] md:mt-[22%] md:ml-[10%] sm:mt-[70%] sm:px-4"
          >
            <p className=" text-left md:text-2xl text-white bg-useabl shadow-xl md:p-12 rounded-2xl sm:text-[1.5em] sm:p-6">
              Plongez au cœur de l’action avec l’atelier <br />
              <i className="text-useayl">En Mode Carrière </i>
              en proposant aux jeunes de réfléchir à leur orientation en faisant
              le lien entre passion, scolarité et réussite professionnelle.{" "}
              <br />
              Leur mission ? Gérer la carrière d’un prodige de leur génération
              en s’aidant des matières scolaires pour lui permettre de réaliser
              son ambition. Et découvrir à travers lui les multiples métiers au
              service des plus grandes réussites.{" "}
            </p>
          </motion.div>

          <div className="mt-[5%] md:px-64 sm:px-8 ">
            <Player />
          </div>
        </section>

        <section className=" flex md:flex-row sm:flex-col justify-center gap-8 md:w-[100%] md:mt-[10%] sm:mt-4">
          <div className="md:w-[50%] md:ml-[10%] md:px-0 sm:px-4">
            <Effetg>
              <h4 className="text-useayl md:text-5xl font-bold mb-2 sm:text-[3.5em]">
                Le joueur
              </h4>
              <div
                style={{
                  borderTop: "2px solid #fcb040 ",
                  marginBottom: "36px",
                }}
              ></div>
              <div className="">
                <p className=" text-left md:text-xl text-white bg-useabl md:p-12 rounded-2xl shadow-xl sm:text-[1em] sm:p-6">
                  D’abord conseillers, les jeunes mobilisent le français pour
                  assurer sa communication, les mathématiques pour gérer son
                  capital financier. L’histoire et la géographie pour prendre la
                  bonne décision quand vient le moment de changer d’équipe, de
                  culture et de continent.{" "}
                </p>
                <div className="md:ml-24 sm:ml-0 sm:mt-0 ">
                  <img
                    className="md:w-[55%] sm:w-[60%] border-2 border-useayl rounded-xl -rotate-6 md:-mt-6 shadow-xl"
                    src={getImagePath("EMCexempleUn.jpg")}
                    alt="Exemple EMC 1"
                  />
                  <img
                    className="md:w-[55%] sm:w-[60%] border-2 border-useayl rounded-xl -rotate-6 md:ml-24 -mt-24 sm:ml-16 shadow-xl"
                    src={getImagePath("EMCexempleSept.jpg")}
                    alt="Exemple EMC 7"
                  />
                  <img
                    className="md:w-[55%] sm:w-[60%] border-2 border-useayl rounded-xl -rotate-6 md:ml-48 -mt-24 sm:ml-32 shadow-xl"
                    src={getImagePath("EMCexempleTrois.jpg")}
                    alt="Exemple EMC 3"
                  />
                </div>
              </div>
            </Effetg>
          </div>
          <div className="w-[50%] md:block sm:hidden">
            <Effetd>
              <img src={getImagePath("brahim2.png")} alt="Joueur" />
            </Effetd>
          </div>
        </section>

        <section className=" flex md:flex-row sm:flex-col w-full mt-[0%]">
          <div className="w-[100%] ml-[0%] md:block sm:hidden">
            <Effetg>
              <img className="w-[80%] -mt-[5%]" src={getImagePath("cartes1.png")} alt="Cartes 1" />
              <img className="w-[80%] -mt-[20%] ml-[30%]" src={getImagePath("cartes2.png")} alt="Cartes 2" />
            </Effetg>
          </div>
          <div className="md:w-[70%] sm:mt-10 md:mr-[8%] sm:px-4">
            <Effetd>
              <h1 className="text-useayl md:text-2xl font-bold text-right mb-2 sm:text-[2em]">
                Le club
              </h1>
              <div
                style={{
                  borderTop: "2px solid #fcb040 ",
                  marginBottom: "36px",
                }}
              ></div>

              <div className="">
                <p className=" text-left md:text-xl text-white bg-useabl md:p-12 rounded-2xl shadow-xl sm:text-[1em] sm:p-6">
                  En devenant membres du conseil d’administration d’un club de
                  football, les jeunes découvrent les métiers gravitant autour
                  des athlètes. <br />
                  Autant de voies professionnelles passionnantes qui résonnent
                  profondément avec leur passion.{" "}
                </p>
                <div className="md:ml-24 sm:ml-0 sm:mt-0 ">
                  <img
                    className="md:w-[55%] sm:w-[60%] border-2 border-useayl rounded-xl rotate-6 md:-mt-6 md:ml-0 sm:ml-32 shadow-xl"
                    src={getImagePath("EMCexempleSix.jpg")}
                    alt="Club exemple 1"
                  />
                  <img
                    className="md:w-[55%] sm:w-[60%] border-2 border-useayl rounded-xl rotate-6 md:ml-24 -mt-24 sm:ml-16 shadow-xl"
                    src={getImagePath("EMCexempleCinq.jpg")}
                    alt="Club exemple 2"
                  />
                  <img
                    className="md:w-[55%] sm:w-[60%] border-2 border-useayl rounded-xl rotate-6 md:ml-48 -mt-24 sm:ml-0 shadow-xl"
                    src={getImagePath("EMCexempleQuatre.jpg")}
                    alt="Club exemple 3"
                  />
                </div>
              </div>
            </Effetd>
          </div>
        </section>

        <section className="ballon md:mt-[5%] sm:mt-[15%]">
          <div className="flex justify-center w-[100%]">
            <EffetCentre>
              <h1 className="md:text-2xl text-useabl font-bold tracking-normal subpixel-antialiased text-center mb-2 sm:text-[1.8em]">
                Comment participer ?
              </h1>
            </EffetCentre>
          </div>
          <EffetCentre>
            <div className=" flex flex-col justify-center mt-[1%] w-[100%] md:px-[25%]">
              <p className="text-useabl md:text-center sm:text-left md:text-xl  sm:text-[1.2em] px-6  pt-6 subpixel-antialiased">
                Notre association à but non lucratif {`s'engage`} à fournir des
                contenus pédagogiques de qualité aux élèves du Réseau
                d’Éducation Prioritaire.
              </p>
              <h3 className="text-useabl md:text-center sm:text-left md:text-xl sm:text-[1.2em] h3x-6 pt-6 subpixel-antialiased">
                En soutenant En Mode Carrière, vous ne financez pas simplement
                un projet éducatif, vous investissez dans une solution
                audacieuse et essentielle pour redonner espoir à des milliers de
                jeunes en transformant le visage de notre société.
              </h3>
            </div>
          </EffetCentre>

          <EffetCentre>
            <div className="flex justify-center md:-mt-24 sm:-mt-36 md:mb-8 sm:mb-0 w-[100%]">
              <img className="md:w-[60%] sm:w-[100%]" src={getImagePath("ensemble.png")} alt="Ensemble" />
            </div>
          </EffetCentre>
          <Footer />
        </section>
      </div>
  );
};
