import Hero from "../components/home/Hero";
import TrendingPosts from "../components/home/TrendingPosts";

export default function Home() {
  return (
    <div className="flex flex-col gap-14">
      <Hero />
      <TrendingPosts />
    </div>
  );
}
