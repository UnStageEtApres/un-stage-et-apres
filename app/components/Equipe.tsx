"use client";
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Animation variants
const fadeInVariants = {
  visible: { opacity: 1, transition: { duration: 0.6, delay: 0.5 } },
  hidden: { opacity: 0 },
};

// Get base path for images
const getImagePath = (imageName: string) => {
  // In production with basePath, use the full path
  // In development, use relative path
  const basePath = process.env.NODE_ENV === 'production' ? '/app2test' : '';
  return `${basePath}/${imageName}`;
};

// Team member data
const teamMembers = {
  founders: [
    {
      name: "Bastien Le Coz",
      role: "Président - fondateur",
      image: getImagePath("bastien.jpg"),
    },
    {
      name: "Mickaël Vidal",
      role: "Trésorier - fondateur",
      image: getImagePath("mickael.jpg"),
    },
  ],
  staff: [
    {
      name: "Anis Allouch",
      role: "Responsable des partenariats",
      email: "anis@usea.fr",
      image: getImagePath("anis.jpg"),
    },
    {
      name: "Omar Benlaala",
      role: "Responsable pédagogique",
      email: "omar@usea.fr",
      image: getImagePath("omar.jpg"),
    },
    {
      name: "Gabel Trikzi",
      role: "Chargée de missions",
      email: "gabel@usea.fr",
      image: getImagePath("gabel.jpg"),
    },
    {
      name: "Yasmine ORCHI",
      role: "Chargée de missions",
      email: "yasmine@usea.fr",
      image: getImagePath("yasmine.png"),
    },
  ],
};

// Team Card Component
interface TeamCardProps {
  name: string;
  role: string;
  image: string;
  email?: string;
}

const TeamCard: React.FC<TeamCardProps> = ({ name, role, image, email }) => {
  return (
    <div className="relative grid md:h-[21rem] md:w-[26%] sm:w-[45%] items-end justify-center overflow-hidden text-center rounded-xl group">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
        style={{ backgroundImage: `url('${image}')` }}
      >
        <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/80 via-black/10" />
      </div>

      {/* Content */}
      <div className="relative pt-14 px-6 md:px-12 pb-6">
        <h2 className="text-white font-medium text-2xl leading-[1.5]">{name}</h2>
        <p className="text-useayl font-normal">{role}</p>
        {email && (
          <a
            href={`mailto:${email}`}
            className="block mt-2 text-white font-medium hover:text-useabl transition-colors"
          >
            {email}
          </a>
        )}
      </div>
    </div>
  );
};

const Equipe = () => {
  const control = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true }); 

  React.useEffect(() => {
    if (inView) {
      control.start("visible");
    }
  }, [control, inView]);

  return (
    <motion.div
      ref={ref}
      variants={fadeInVariants}
      initial="hidden"
      animate={control}
      className="md:mx-[10%] sm:mx-2"
    >
      {/* Title */}
      <h1 className="text-useabl font-bold md:text-[3.5vw] lg:text-left sm:text-center sm:text-[8vw]">
        {`L'équipe`}
      </h1>

      {/* Founders Row */}
      <div className="flex md:flex-nowrap sm:flex-wrap justify-center md:px-[10%] pt-4 sm:px-0 md:gap-2 sm:gap-2">
        {teamMembers.founders.map((member, index) => (
          <TeamCard key={index} {...member} />
        ))}
      </div>

      {/* Staff Row */}
      <div className="flex md:flex-nowrap sm:flex-wrap justify-center md:px-[10%] pt-2 sm:px-0 md:gap-2 sm:gap-2">
        {teamMembers.staff.map((member, index) => (
          <TeamCard key={index} {...member} />
        ))}
      </div>
    </motion.div>
  );
};

export default Equipe;