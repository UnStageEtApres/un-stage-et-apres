"use client";
import React from "react";
import BoxCaroussel from "./BoxCaroussel";
import BoxTitre from "./BoxTitre";
import { BoxTexteDeux, BoxTexteUn } from "./BoxText";
import BoxLien from "./BoxLien";

const ActionsDeux = () => {
  return (
    <>
      <div className="min-h-screen w-full bg-gradient-to-b from-[#fcb040] to-white flex flex-col relative z-10 pb-40">
        <div className="md:mx-[10%] sm:mx-[2%]">
          <div className="w-[100%]">
            <BoxTitre />
          </div>
        </div>

        <div className="md:flex justify-between w-[100%]">
          <div className="md:flex md:justify-between sm:justify-center w-full gap-8 md:mt-12 sm:mt-6">
            <div className="md:w-[55%] md:-ml-24 sm:w-[100%] sm:m-0">
              <BoxCaroussel />
            </div>
            <div className="md:w-[35%] md:mr-[10%] sm:mr-[0%] self-end md:mb-32 sm:mt-6 sm:mb-10">
              <BoxTexteUn />
            </div>
          </div>
        </div>

        <div className="md:mx-[0%] sm:mx-[0%]">
          <div className="flex md:justify-between sm:justify-center w-full">
            <div className="md:w-[40%] sm:w-[100%] self-center md:ml-[10%] sm:ml-[0%] mb-4 ">
              <BoxTexteDeux />
            </div>
     <div className="md:relative md:w-[45%] md:mr-[5%] sm:mr-[3%] md:-translate-y-20 sm:translate-y-0 transform md:opacity-100 sm:opacity-20">
  <BoxLien />
</div>
          </div>
        </div>

        <div className="md:mx-[0%] sm:mx-[0%]"></div>
      </div>
    </>
  );
};

export default ActionsDeux;
