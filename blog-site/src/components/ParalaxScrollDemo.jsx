"use client";
import { ParallaxScroll } from "./ui/parallaxscroll";

export function ParallaxScrollDemo(props) {
  return <ParallaxScroll images={props.images} className={"flex"} />;
}
