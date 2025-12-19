import { Home, BookOpen, PenBox } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
function CardsSection() {
  const cards = [
    {
      icon: <Home stroke="#7371FC" />,
      title: "Home",
      shortDisc: "Return To Home Page",
      disc: "You are currently on the Home Page this is the main or entry point of the website",
      subtitle: {
        path: "/",
        text: "Home",
      },
    },
    {
      icon: <BookOpen stroke="#7371FC" />,
      title: "Blog",
      shortDisc: "Read Latest articels",
      disc: "Browse a latest Collection of articles to explore the world",

      subtitle: {
        path: "/blog",
        text: "Blog",
      },
    },
    {
      icon: <PenBox stroke="#7371FC" />,
      title: "Create Post",
      shortDisc: "Share you thoughts",
      disc: "Have something to say? Create a new blog post to share it with our community.",
      subtitle: {
        path: "/create-post",
        text: "Create Post",
      },
    },
  ];
  return (
    <section className="flex justify-between gap-4 [&>div]:border-white [&>div]:border [&>div]:p-3 items-center w-full p-2 md:p-4 lg:p-6">
      {/* Cards Section */}
      {cards.map((card, index) => (
        <div
          key={index}
          className="rounded-md flex flex-col justify-between py-4 shadow-2xs bg-accent border max-w-72 min-h-64 dark:bg-[#212121]"
        >
          <div>
            <div className="w-10 h-10 flex justify-center items-center bg-[#D8D7FE] rounded-md border-white border mb-3">
              {card.icon}
            </div>
            <h3 className="text-2xl">{card.title}</h3>
            <p className="text-base">{card.shortDisc}</p>
          </div>
          <div>
            <p className="my-2">{card.disc}</p>
            <Link
              className={`${buttonVariants({
                variant: "outline",
              })} rounded-full cursor-pointer w-full`}
              href={card.subtitle.path}
            >
              {card.subtitle.text}
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}
export default CardsSection;
