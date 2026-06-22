import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import EventsSection from "../components/EventsSection";
import UserJourney from "../components/UserJourney";
import WhatIsBotLeague from "../components/WhatIsBotLeague";
import Categories from "../components/Categories";
import Disciplines from "../components/Disciplines";
import LeagueAdvantage from "../components/LeagueAdvantage";
import JoinEcosystem from "../components/JoinEcosystem";

const Home = () => {
  return (
    <div className="bg-[#1A1919] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <EventsSection />
      <UserJourney />
      <WhatIsBotLeague />
      <Categories />
      <Disciplines />
      <LeagueAdvantage />
      <JoinEcosystem />
    </div>
  );
};

export default Home;
