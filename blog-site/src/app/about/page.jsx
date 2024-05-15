import Image from "next/image";
import {NavBar} from "@/components/NavBar"
import {SparklesPreview} from "@/components/SparklesPreview"
import {Footer} from "@/components/Footer"
import "./about.css";


function AboutTextSection(props) {
  
  return (
    <div className="about-text-container">
      <h1 className="about-text-header">{props.header }</h1>
      <p className="about-text-body">{props.body}</p>
    </div>
    
  );
}
 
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
              <SparklesPreview
                Title="About Me"
                header="Isaac Anderson 3000"
                body="I am a fashion model, with a Math degree. Beat that!"
            />
            <AboutTextSection
              header="Isaac Anderson"
              body="I am going to conquer fashion with my Mathematics degree"
            
            />

            


          </div>
        </div>
      </div>
      <Footer/>
    
      {/* <main className="flex min-h-screen flex-col items-center justify-between p-24">
        
      </main> */}
    </>
);
}
