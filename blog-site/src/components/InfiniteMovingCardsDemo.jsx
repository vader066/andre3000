"use client";

import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

export function InfiniteMovingCardsDemo() {
  return (
    <div className=" h-auto rounded-md flex flex-col antialiased bg-white dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards
        items={images}
        direction="left"
        speed="normal"
      />
    </div>
  );
}

const images = [
  // {
  //   src: 'https://i.pinimg.com/originals/26/6b/5d/266b5d1b781c02114082721e996b1411.jpg',
  //   alt: 'photo',
  //   number: 1
  // },
  {
    src: 'https://i.pinimg.com/originals/90/5f/55/905f557eda57fb01848bb54145dc2f0e.jpg',
    alt: 'photo',
    number: 2
  },
  // {
  //   src: 'https://i.pinimg.com/originals/26/6b/5d/266b5d1b781c02114082721e996b1411.jpg',
  //   alt: 'photo',
  //   number: 3
  // },
  // {
  //   src: 'https://i.pinimg.com/originals/90/5f/55/905f557eda57fb01848bb54145dc2f0e.jpg',
  //   alt: 'photo',
  //   number: 4
  // },
]

