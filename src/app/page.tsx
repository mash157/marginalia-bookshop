import { Skip } from "@/components/Skip";
import { Header } from "@/components/Header";
import { ArcHero } from "@/components/ArcHero";
import { GenreShelves } from "@/components/GenreShelves";
import { BooksellerPick } from "@/components/BooksellerPick";
import { NewOnTable } from "@/components/NewOnTable";
import { Visit } from "@/components/Visit";
import { Footer } from "@/components/Footer";
import { Bag } from "@/components/Bag";
import { Reader } from "@/components/Reader";
import { Motion } from "@/components/Motion";

export default function Page() {
  return (
    <>
      <Skip />
      <div id="top" />
      <Header />
      <main id="main" tabIndex={-1}>
        <ArcHero />
        <GenreShelves />
        <BooksellerPick />
        <NewOnTable />
        <Visit />
      </main>
      <Footer />
      <Bag />
      <Reader />
      <Motion />
    </>
  );
}
