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



export default async function Home() {  
  
  const test = await getTest();
  
  function AboutTextSection(props) {
    
    return (
      <div className="about-text-container">
        <h1 className="about-text-header">{props.header }</h1>
        <p className="about-text-body">{props.body}</p>
      </div>
      
    );
  }
  return (

    <div className="background-container">
      <div className="container">
        <div className="item1">
          <NavBar/>
        </div>
        <div className="item3">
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
                      body={test.bio}
                    />
                </div>
              </div>
            </div>
        </div>
        <div className="item4">
          <Footer/>
        </div>
      </div>
    </div>


);
}

export const revalidate = 60
// export const dynamic = "force-dynamic";
