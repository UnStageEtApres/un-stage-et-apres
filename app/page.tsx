import Nav from "./components/Nav";
import Intro from "./components/Intro";
import Presentation from "./components/Presentation";
import Navbar from "./components/NavBar";
import ActionsDeux from "./components/ActionEnDeux/ActionEnDeux";
import Outils from "./components/Outils/Outil";
import Equipe from "./components/Equipe";
import Partenaire from "./components/Partenaire";
import Contact from "./components/Contact";
import Footer from "./footer";

export default function Home() {
  return (
    <div className="font-prompt">
      {/* Hero Section */}
      <main className="lg:px-10 sm:px-0 bg-useayl h-screen">
        <Nav />
        <section id="intro" className="flex-1 md:py-[8%] sm:py-[2%]">
          <Intro />
        </section>
      </main>

      {/* Presentation Section */}
      <section
        id="presentation"
        className="w-full min-h-screen md:py-[7%] sm:py-[10%] bg-useayl"
      >
        <Presentation />
      </section>

      {/* Navigation Bar */}
      <section id="contenu" className="w-full bg-useayl">
        <Navbar />
      </section>

      {/* Actions Section */}
      <section id="actions" className="w-full min-h-screen">
        <ActionsDeux />
      </section>

      {/* Outils Section */}
      <section
        id="outils"
        className="w-full min-h-screen bg-useayl md:py-[8%] sm:py-[10%] md:pb-[2%]"
      >
        <Outils />
      </section>

      {/* Equipe Section */}
      <section
        id="equipe"
        className="w-full min-h-screen md:py-[2%] sm:py-[5%] bg-useayl"
      >
        <Equipe />
      </section>
      {/* Equipe Partenaire */}
      <section
        id="partenaire"
        className="w-full min-h-screen md:py-[2%] sm:py-[5%] bg-useayl"
      >
        <Partenaire />
      </section>
      {/* Equipe Contact */}
      <section
        id="contact"
        className="w-full min-h-screen md:py-[2%] sm:py-[5%] bg-useayl"
      >
        <Contact />
      </section>
      <Footer/>
    </div>
  );
}
