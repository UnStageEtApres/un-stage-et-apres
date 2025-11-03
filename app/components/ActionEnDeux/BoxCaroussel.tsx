import React from "react";
import { useInView } from "@react-spring/web";
import { motion, useAnimation } from "framer-motion";
import { Carousel } from "@material-tailwind/react";

const BoxCaroussel = () => {
  const control = useAnimation();

  const [ref, inView] = useInView();
  React.useEffect(() => {
    if (inView) {
      control.start("visible");
    } else {
      control.start("hidden");
    }
  }, [control, inView]);

  return (<></>)

};

export default BoxCaroussel;

