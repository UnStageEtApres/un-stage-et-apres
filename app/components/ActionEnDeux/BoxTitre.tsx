import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";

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
        variants={{
          visible: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } },
          hidden: { opacity: 0 },
        }}
        initial="hidden"
        animate={control}
      >
        <h1 className="text-useabl font-bold md:text-[3.5vw] lg:text-left sm:text-center sm:text-[8vw]">
          Nos actions
        </h1>
      </motion.div>
    </>
  );
};

export default BoxTitre;