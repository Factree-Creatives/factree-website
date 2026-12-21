import Header from "@/components/Header";
import HomeReel from "@/components/HomeReel";
import Loader from "@/components/Loader";

export default function Home() {
  return (
    <main className="home">
      <h1 className="sr">Factree Creatives, full-service creative agency in Singapore</h1>
      <HomeReel />
      <Header placement="home" />
      <Loader />
    </main>
  );
}
