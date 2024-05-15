import Image from "next/image";
import {NavBar} from "@/components/NavBar"
import {SparklesPreview} from "@/components/SparklesPreview"
import {Footer} from "@/components/Footer"
import "./about.css";
 
export default function Home() {
  return (
    <>
      <NavBar/>
      <div className="about-main">
        <div className="about-left-panel">
          <div className="about-img">
            <Image
              fill={true}
              src={'/pictures/5.jpg'}
              alt="image"
            
            />
          </div>
        </div>
        <div className="about-right-panel">
          <div className="about-description">
            <div className="inner-child">
              <SparklesPreview Title="About Me"/>

            </div>

          </div>
        </div>
      </div>
      <Footer/>
    
      {/* <main className="flex min-h-screen flex-col items-center justify-between p-24">
        
      </main> */}
    </>
);
}
