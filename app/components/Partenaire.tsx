"use client";
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const fadeInVariants = {
  visible: { opacity: 1, transition: { duration: 0.6, delay: 0.5 } },
  hidden: { opacity: 0 },
};

const financialPartners = [
  { src: "./l2.png", width: "md:w-[10%]" },
  { src: "./l3.png", width: "md:w-[10%]" },
  { src: "./l4.png", width: "md:w-[8%]" },
  { src: "./l4-2.png", width: "md:w-[8%]" },
  { src: "./l5.png", width: "md:w-[8%]" },
  { src: "./l6.png", width: "md:w-[6%]" },
  { src: "./l7.png", width: "md:w-[12%]" },
  { src: "./l8.png", width: "md:w-[12%]" },
  { src: "./l9.png", width: "md:w-[6%]" },
  { src: "./Mecenat.png", width: "md:w-[10%]" },
  { src: "./l11.png", width: "md:w-[7%]" },
  { src: "./l13.png", width: "md:w-[10%]" },
  { src: "./l1.png", width: "md:w-[12%]" },
  { src: "./l14.png", width: "md:w-[7%]" },
  { src: "./l15.png", width: "md:w-[10%]" },
  { src: "./l16.png", width: "md:w-[8%]" },
  { src: "./l16-2.png", width: "md:w-[8%]" },
  { src: "./Creteil.png", width: "md:w-[5%]" },
  { src: "./l17.png", width: "md:w-[9%]" },
  { src: "./Metier.jpg", width: "md:w-[5%]" },
  { src: "./l18.png", width: "md:w-[8%]" },
  { src: "./l19.png", width: "md:w-[10%]" },
  { src: "./l20.png", width: "md:w-[7%]" },
  { src: "./l23.png", width: "md:w-[10%]" },
  { src: "./l36.png", width: "md:w-[10%]" },
  { src: "./l25.png", width: "md:w-[10%]" },
  { src: "./l26.png", width: "md:w-[10%]" },
  { src: "./Arundo.png", width: "md:w-[8%]" },
  { src: "./l29.png", width: "md:w-[10%]" },
  { src: "./l58.png", width: "md:w-[10%]" },
];

const supportPartners = [
  { src: "./Servier.png", width: "md:w-[10%]" },
  { src: "./l45-2.png", width: "md:w-[10%]" },
  { src: "./logoCAI.svg", width: "md:w-[6%]" },
  { src: "./caps.png", width: "md:w-[9%]" },
  { src: "./l29-1.svg", width: "md:w-[13%]" },
  { src: "./l42.png", width: "md:w-[10%]" },
  { src: "./l48.png", width: "md:w-[9%]" },
  { src: "./l31.png", width: "md:w-[10%]" },
  { src: "./Komeet.svg", width: "md:w-[10%]" },
  { src: "./l57.png", width: "md:w-[6%]" },
  { src: "./l45-3.png", width: "md:w-[10%]" },
  { src: "./l46.png", width: "md:w-[6%]" },
  { src: "./l30.png", width: "md:w-[6%]" },
  { src: "./l49.png", width: "md:w-[9%]" },
  { src: "./l50.png", width: "md:w-[10%]" },
  { src: "./l51.png", width: "md:w-[6%]" },
  { src: "./l52.png", width: "md:w-[8%]" },
  { src: "./l53.png", width: "md:w-[8%]" },
  { src: "./l54.png", width: "md:w-[12%]" },
  { src: "./l55.png", width: "md:w-[6%]" },
  { src: "./l56.png", width: "md:w-[11%]" },
  { src: "./HRmind.png", width: "md:w-[10%]" },
  { src: "./logoWinside.svg", width: "md:w-[10%]" },
  { src: "./Primexis.jpg", width: "md:w-[6%]" },
  { src: "./Exalt.png", width: "md:w-[8%]" },
  { src: "./EmersonAuditConseil.svg", width: "md:w-[8%]" },
  { src: "./logoAstrelya.png", width: "md:w-[5%]" },
  { src: "./Agap2.png", width: "md:w-[8%]" },
  { src: "./Elitys.png", width: "md:w-[9%]" },
  { src: "./logoStrategiesSportInvest.png", width: "md:w-[3%]" },
  { src: "./logoCausiere.jpg", width: "md:w-[10%]" },
];

interface LogoProps {
  src: string;
  width: string;
  delay?: number;
}

const Logo: React.FC<LogoProps> = ({ src, width, delay = 0 }) => {
  return (
    <motion.div
      className={`${width} sm:w-[20%]`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <img src={src} alt="Partner logo" className="w-full h-auto" />
    </motion.div>
  );
};

interface PartnerSectionProps {
  title: string;
  logos: Array<{ src: string; width: string }>;
}

const PartnerSection: React.FC<PartnerSectionProps> = ({ title, logos }) => {
  const control = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true });

  React.useEffect(() => {
    if (inView) {
      control.start("visible");
    }
  }, [control, inView]);

  return (
    <>
      <motion.h2
        ref={ref}
        variants={fadeInVariants}
        initial="hidden"
        animate={control}
        className="text-center my-[2%] text-white md:text-[1.4vw] sm:text-[5vw]"
      >
        {title}
      </motion.h2>
      <div className="flex flex-wrap justify-center items-center w-full gap-4 md:px-[10%] sm:px-[1%]">
        {logos.map((logo, index) => (
          <Logo key={index} src={logo.src} width={logo.width} delay={index * 0.05} />
        ))}
      </div>
    </>
  );
};

const Partenaire = () => {
  const control = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true });

  React.useEffect(() => {
    if (inView) {
      control.start("visible");
    }
  }, [control, inView]);

  return (
    <div>
      <motion.div
        ref={ref}
        variants={fadeInVariants}
        initial="hidden"
        animate={control}
        className="md:mx-[10%] sm:mx-2"
      >
        <h1 className="text-useabl font-bold md:text-[3.5vw] lg:text-left sm:text-center sm:text-[8vw]">
          Partenaires
        </h1>
      </motion.div>

      <PartnerSection
        title="Ils nous soutiennent financièrement et accompagnent nos actions"
        logos={financialPartners}
      />

      <PartnerSection
        title="Ils accompagnent nos actions"
        logos={supportPartners}
      />
    </div>
  );
};

export default Partenaire;