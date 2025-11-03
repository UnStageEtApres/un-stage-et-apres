import Nav from "./components/Nav";
import Intro from "./components/Intro";
import Presentation from "./components/Presentation";
import Navbar from "./components/NavBar";
import ActionsDeux from "./components/ActionEnDeux/ActionEnDeux";
import Outils from "./components/Outils/Outil";

// import Partenaires from "./partenaires";

// import Equipe from "./equipedeux";
// import Outils from "./outils";
// import Footer from "./footer";
// import Contacts from "./contacts";

// import ActionsDeux from "./actionsDeux";

export default function Home() {
  return (
    <>
      <main className=" font-prompt lg:px-10 sm:px-0 bg-useayl h-screen">
        <Nav />
        <section id="intro" className="flex-1 md:py-[8%] sm:py-[2%]">
          <Intro />
        </section>
      </main>
      <section
        id="presentation"
        className="font-prompt min-w-screen min-h-screen md:py-[7%] sm:py-[10%] bg-useayl"
      >
        <Presentation />
      </section>
      <section id="contenu" className="h-auto bg-useayl">
        <Navbar />
      </section>
      <section
        id="actions"
        className="font-prompt min-w-screen md:min-h-screen sm:min-h-screen md:pt-[8%] sm:py-0 sm:m-0 "
      >
        <ActionsDeux />
      </section>
      <section
        id="outils"
        className="font-prompt w-full min-h-screen bg-[#fcb040] md:pt-[50%] relative z-0 pt-40"
      >
        <Outils />
      </section>
      {/*
       
        <section
          id="equipe"
          className="font-prompt min-w-screen md:min-h-screen md:py-[8%] sm:py-[5%] bg-useayl"
        >
          <Equipe />
        </section>
        <section
          id="partenaires"
          className="font-prompt min-w-screen md:min-h-auto md:py-[8%] sm:py-[10%]"
        >
          <Partenaires />
        </section>
        <section
          id="contacts"
          className="font-prompt min-w-screen md:min-h-auto md:py-[8%] sm:py-[25%]"
        >
          <Contacts />
        </section> */}
      {/* <Footer className=" bottom-0" /> */}
      {/* </section> */}
    </>
  );
}
