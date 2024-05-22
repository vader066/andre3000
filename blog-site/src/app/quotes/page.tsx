import Image from "next/image";
import { createClient, groq } from "next-sanity";
import {NavBar} from "@/components/NavBar"
import {Footer} from "@/components/Footer"
import {WeeklyQuote} from "@/components/WeeklyQuote"
import PaginationSection from "@/components/PaginatonSection"
import "../home.css"




const client = createClient({
    projectId: 'g8t2kdxu',
    dataset: "production",
    apiVersion: "2024-05-17"
})


const getQuotes = async (lastPage: number = 0) => {

  const numberOfItems = 4; //number of quotes rendered on a single page!!!
  const query = groq`
      *[_type == "quotes"] | order(_createdAt desc)[${lastPage}...${lastPage + numberOfItems}]{

      _id,
      _createdAt,
      text,
      highlight,
      "slug": slug.current

      }`
  return client.fetch(query, {lastId: lastPage});
};

const getTotalPosts = async () => {
  const query = groq`count(*[_type == 'quotes'])`;
  return client.fetch(query);
};


export default async function Home({searchParams}:{searchParams: any}){
  const pageNum = Number(searchParams?.page ?? 0);
  const quotes = await getQuotes(pageNum); 
  const postsNum = await getTotalPosts()

  const posts = quotes.map((quote: { text: string; highlight: string; }) => {
    return(
      <WeeklyQuote
        mainText={quote.text + quote.highlight}
        highlight={quote.highlight}
      />
    )
  })

  return (
    <div className="background-container">
      <div className="container">
        <div className="item1">
          <NavBar/>
        </div>

        <div className="item2">
          {posts}
          <PaginationSection maxPage={postsNum} />
        </div>

        <div className="item3">
        </div>
        <div className="item4">
          <Footer/>
        </div>
      </div>
    </div>
    
);
}
