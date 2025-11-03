"use client";

import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const BoxCaroussel = () => {
  const control = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true });

  React.useEffect(() => {
    if (inView) control.start("visible");
  }, [control, inView]);

  const images = [
    "/Actions1.jpg",
    "/Actions2.jpg",
    "/Actions3.jpg",
    "/Actions4.jpg",
    "/Actions5.jpg",
    "/Actions6.jpg",
    "/Actions7.jpg",
    "/Actions8.jpg",
    "/Actions9.jpg",
    "/Actions10.jpg",
    "/Actions11.jpg",
    "/Actions12.jpg",
    "/Actions13.jpg",
    "/Actions14.jpg",
    "/Actions15.jpg",
    "/Actions16.jpg",
  ];

  return (
    <motion.div
      ref={ref}
      variants={{
        visible: { opacity: 1, transition: { duration: 1 } },
        hidden: { opacity: 0 },
      }}
      initial="hidden"
      animate={control}
      className="boxImages flex justify-center"
    >
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop
        effect="fade"
        pagination={{ clickable: true }}
        className="w-[85%] max-w-3xl aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_25px_40px_-15px_rgba(0,0,0,0.3)] shadow-white/50"
      >
        {images.map((src, index) => (
          <SwiperSlide key={index} className="relative">
            <img
              src={src}
              alt={`Actions ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.div>
  );
};

export default BoxCaroussel;
