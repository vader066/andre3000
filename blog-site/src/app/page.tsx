import Image from "next/image";
import {NavBar} from "@/components/NavBar"
import {ImagesSliderHero} from "@/components/ImagesSliderHero"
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
    <>
      <NavBar/>
      <ImagesSliderHero/>
      {/* <Post img={"/pictures/2.jpg"}/> */}
      {posts}
      <main className="flex min-h-screen flex-col items-center justify-between p-24">
        
      </main>
      <Footer/>
    
    </>
);
}
