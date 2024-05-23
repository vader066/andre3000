"use client";

import { motion } from "framer-motion";
import React from "react";
import { AuroraBackground } from "./ui/aurora-background";

export function AuroraBackgroundDemo(props) {
  return (

    // style={{'background-image': url('/static/wallpaper/backgroundhome.jpg')}
    
    <AuroraBackground className="bg-blue">
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.2,
          duration: 0.5,
          ease: "easeInOut",
        }}
        className="relative flex flex-col gap-4 items-center justify-center px-4"
      >
        <div className="text-3xl md:text-7xl font-bold dark:text-white text-center">
          {props.boldText}
        </div>
        <div className="font-extralight text-base md:text-4xl dark:text-neutral-200 py-4">
          {props.lightText}
        </div>
        <button className="bg-black dark:bg-white rounded-full w-fit text-white dark:text-black px-4 py-2">
          {props.buttonText}
        </button>
      </motion.div>
    </AuroraBackground>
  );
}
