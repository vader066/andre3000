import Image from "next/image";
import {NavBar} from "@/components/NavBar"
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
            objectFit="cover"

            src={'https://images.unsplash.com/photo-1714572877812-7b416fbd4314?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}
          
          />
          
        </div>
        <div className="right-pane">
          {/* <contact/ link="#" text="wubba lubba dub dug"> */}
          <Contact title="Chat me" comment="I'm available for a chat to discuss potential collaborations or simply connect." link="#" text="Instagram"/>
          <Contact title="Call me" comment="Looking for a more personal touch? Don't hesitate to give me a call." link="#" text="+233 000 111 222"/>
          <Contact title="Mail me" comment=" Reach out to me via email! I'm happy to answer questions or discuss potential opportunities." link="#" text="Email"/>
          <Contact title="Link up" comment="Looking to connect on a professional level? Find me on LinkedIn." link="#" text="vader066"/>

        </div>



      {/* <main className="flex min-h-screen flex-col items-center justify-between p-24">
        
      </main> */}
      </div>
      <Footer/>
    </div>
);
}
