import Image from "next/image";
import {NavBar} from "@/components/NavBar"
import {ImagesSliderHero} from "@/components/ImagesSliderHero"
import {ParallaxScrollDemo} from "@/components/ParalaxScrollDemo"
import {Footer} from "@/components/Footer"
import Post from "@/components/Post"
import data from "../../public/pics"
import "./home.css";
 




export default function Home() {

  const posts = data.map((item)=>{
    return(<Post
    img={item.img_src}
    
    />);
  })


  return (
    <div className="page grid grid-cols-1 min-h-screen">
      <NavBar/>
      <div className="home-main overflow-y-auto">
          <ImagesSliderHero/>
          <ParallaxScrollDemo/>
      </div>
      <Footer/>

      
      {/* {posts} */}
    </div>
);
}
