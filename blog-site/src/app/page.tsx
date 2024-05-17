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
    <div className="background-container">
      <div className="container">
        <div className="item1">
          <NavBar/>
        </div>

        <div className="item2">
          <ImagesSliderHero/>
        </div>

        <div className="item3">
          <ParallaxScrollDemo/>
        </div>
        <div className="item4">
          <Footer/>
        </div>
        {/* <div className="home-main overflow-y-auto">
        </div> */}

        
        {/* {posts} */}
      </div>
    </div>
);
}
