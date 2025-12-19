import { Button } from "@/components/ui/button";
import CardsSection from "../../components/cards"
export default function Home() {
  return (
    <div className="flex items-center flex-col justify-center  font-sans ">
       <section className="text-center flex flex-col items-center gap-4 py-5 md:py-8 lg:py-12">
        <h1 className="text-5xl text-[#7371FC] font-bold">Welcome to My Blog</h1>
        <p>A simple BlogPost Project build in Next.js tailwind css & Mongo Db, to explore the power of Next.js in Web </p>
       <div className="flex space-x-4 py-3">
         <Button variant="primary" className="rounded-full cursor-pointer"> Start Reading</Button>
        <Button variant="outline" className="rounded-full cursor-pointer">Write a Post</Button>
       </div>
       </section>
       {/* Cards Section */}
       <CardsSection/>
    </div>
  );
}
