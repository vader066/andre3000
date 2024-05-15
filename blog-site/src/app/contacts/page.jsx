import Image from "next/image";
import {NavBar} from "@/components/NavBar"
import {ImagesSliderHero} from "@/components/ImagesSliderHero"
import {Footer} from "@/components/Footer"
import "./contacts.css";
import React from 'react'



export default function Home() {

  function Contact (props){
    return(
  
      <div className="contact">
        <div className="contact-title">{props.title}</div>
        <div className="comment">{props.comment}</div>
        <a href={props.link} className="contact-link">{props.text}</a>
      </div>
    );
  }

  

  return (
    <div className="container">
      <div className="topbar">
        <NavBar/>

      </div>
      <div className="main">
        <div className="left-pane">
          <Image
            layout="fill"

            src={'/pictures/7.jpg'}
          
          />
          
        </div>
        <div className="right-pane">
          {/* <contact/ link="#" text="wubba lubba dub dug"> */}
          <Contact title="Something Basic" comment="This is it" link="#" text="wubba lubba dub dub"/>
          <Contact title="Something Basic" comment="This is it" link="#" text="wubba lubba dub dub"/>
          <Contact title="Something Basic" comment="This is it" link="#" text="wubba lubba dub dub"/>
          <Contact title="Something Basic" comment="This is it" link="#" text="wubba lubba dub dub"/>

        </div>



      {/* <main className="flex min-h-screen flex-col items-center justify-between p-24">
        
      </main> */}
      </div>
      <Footer/>
    </div>
);
}
