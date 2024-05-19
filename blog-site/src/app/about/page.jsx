import Image from "next/image";
import {NavBar} from "@/components/NavBar"
import {SparklesPreview} from "@/components/SparklesPreview"
import {Footer} from "@/components/Footer"
import "./about.css";

import {getProfile} from '../../../sanity/sanity-utils.js'
import {getTest} from '../../../sanity/sanity-utils.js'


// async function getServerSideProps(){
//   const profile = await getProfile();

//   return{
//     props: {
//       profile,
//     },
//     revalidate: 60,
//   };
// }


function AboutTextSection(props) {
  
  return (
    <div className="about-text-container">
      <h1 className="about-text-header">{props.header }</h1>
      <p className="about-text-body">{props.body} Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus inventore tenetur sunt, recusandae laborum voluptates reprehenderit. Temporibus est minus impedit, necessitatibus dicta soluta dolores beatae a ea culpa excepturi asperiores? Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aperiam facilis nisi, corporis ullam exercitationem amet sit dolorum consequuntur dignissimos et accusamus eligendi iure in alias suscipit similique minima enim odio!</p>
    </div>
    
  );
}
 
export default async function Home() {  
  
  const test = await getTest();
  
  return (
    <div className="about-background">
      <NavBar/>
      <div className="about-main">
        <div className="about-left-panel">
          <div className="about-img">
            {test.image && (
              <Image
                fill={true}
                // src={'https://images.unsplash.com/photo-1715440184646-0da47d6d88f4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
                src={test.image}
                alt="image"
                objectFit="cover"
                className="rounded-lg"
              />

            )}
          </div>
        </div>
        <div className="about-right-panel">
          <div className="about-description">
              <SparklesPreview
                Title="About Me"
              />
              <AboutTextSection
                header={test.fullname}
                body='lol'
              />

            


          </div>
        </div>
      </div>
      <Footer/>
    
      {/* <main className="flex min-h-screen flex-col items-center justify-between p-24">
        
      </main> */}
    </div>
);
}

export const revalidate = 60
// export const dynamic = "force-dynamic";
