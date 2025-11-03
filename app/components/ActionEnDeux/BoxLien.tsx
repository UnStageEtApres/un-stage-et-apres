import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";

const BoxLien = () => {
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
        className=" h-auto z-50"
        ref={ref}
        variants={{
          visible: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } },
          hidden: { opacity: 1 },
        }}
        initial="hidden"
        animate={control}
      >
        <img className="rounded-xl" src="./ProgrammeVerticale.png" />
      </motion.div>
    </>
  );
};

export default BoxLien;
