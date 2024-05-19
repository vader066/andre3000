import Image from "next/image";
import {NavBar} from "@/components/NavBar"
import {Footer} from "@/components/Footer"
import {InfiniteMovingCardsDemo} from "@/components/InfiniteMovingCardsDemo"
import {AuroraBackgroundDemo} from "@/components/AuroraBackgroundDemo"
 
export default function Home() {
  return (
    <div className="updates-layout-grid">
      <div className="updates-header">
        <NavBar/>
        <AuroraBackgroundDemo/>

      </div>
      <div className="updates-main">
        <InfiniteMovingCardsDemo/>

      </div>
      <div className="udpdates-footer">
        <Footer/>

      </div>
    
    </div>
);
}

{/* <main className="flex min-h-screen flex-col items-center justify-between p-24">
  
</main> */}