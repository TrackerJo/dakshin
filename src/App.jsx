import AnnouncementBar from "./components/AnnouncementBar.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Menu from "./components/Menu.jsx";
import Story from "./components/Story.jsx";
import Reviews from "./components/Reviews.jsx";
import Visit from "./components/Visit.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <Menu />
        <Story />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
