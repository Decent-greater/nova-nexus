import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const navigationItems = [
  { label: "HOME", active: true },
  { label: "ABOUT US", active: false },
  { label: "YOUR GUIDE", active: false },
  { label: "GAMES", active: false },
  { label: "PLAYER PROFILES", active: false },
  { label: "CONTACT US", active: false },
];

const gameCategories = [
  "LEAGUE OF LEGENDS",
  "COUNTER STRIKE 2",
  "DOTA 2",
  "VALORANT",
];

const topPlayers = [
  {
    name: "FAKER",
    game: "LEAGUE OF LEGENDS",
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1.png",
    background: "/figmaAssets/group-13.png",
  },
  {
    name: "BARRETO",
    game: "EASPORTS FIFA",
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1-1.png",
    background: "/figmaAssets/group-13-1.png",
  },
  {
    name: "CERITH",
    game: "eFOOTBALL",
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1-2.png",
    background: "/figmaAssets/group-13-2.png",
  },
  {
    name: "JEEMZZ",
    game: "PUBG",
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1-3.png",
    background: "/figmaAssets/group-13-3.png",
  },
];

const latestGuides = [
  {
    title: "BEST SETTINGS FOR LEAGUE OF LEGENDS",
    game: "LEAGE OF LEGENDS",
    image: "/figmaAssets/dotaguide-1.png",
    description:
      "When it comes to esports, mastering League of Legends can be particularly challenging at first. This is especially true considering that some of the game's most difficult champions may seem complex and require significant understanding to use effectively. Therefore, optimizing your settings is crucial for enhancing your gameplay.\n\nWhile adopting a set of professional settings won't instantly transform you into a player like Faker, it can undoubtedly facilitate your improvement. Join us as we delve into the Settings menu step by step to help you establish the most suitable LoL settings for your next venture onto the Summoner's Rift.",
    gameTag: "/figmaAssets/rectangle-64-4.svg",
    gameButton: "/figmaAssets/vector-30-7.svg",
  },
  {
    title: "BEST SETTINGS FOR DOTA 2",
    game: "DOTA 2",
    image: "/figmaAssets/dotaguide-1-1.png",
    description:
      "Dota 2 stands as a leading esports title globally, boasting immense popularity. Despite its challenging learning curve, which can deter new players, it remains a captivating game that entices players to strive for higher Matchmaking Rating (MMR).\n\nNevertheless, to excel in competitive Dota 2, optimal settings are essential. Through this guide exploring the settings utilized by top Dota 2 professionals, you can refine your gameplay mechanics and optimize performance to its fullest potential.",
    gameTag: "/figmaAssets/rectangle-64-1.svg",
    gameButton: "/figmaAssets/vector-30-3.svg",
  },
];

const upcomingMatches = [
  {
    time: "18:00",
    team1: "MCK",
    team2: "SK Gaming",
    team1Logo: "/figmaAssets/group-37.png",
    team2Logo: "/figmaAssets/group-38.png",
    background: "/figmaAssets/group-41.png",
  },
  {
    time: "18:00",
    team1: "FNATIC",
    team2: "MAD Lions KOI",
    team1Logo: "/figmaAssets/1200px-esports-organization-fnatic-logo-1.png",
    team2Logo: "/figmaAssets/mad-lions-koilogo-square-1.png",
    background: "/figmaAssets/group-52.png",
  },
];

export const HomeWithHero = (): JSX.Element => {
  const [activeNavItem, setActiveNavItem] = useState("HOME");
  const [selectedGameCategory, setSelectedGameCategory] = useState("");
  const { toast } = useToast();

  const handleNavigationClick = (label: string) => {
    setActiveNavItem(label);
    toast({
      title: `Navigating to ${label}`,
      description: `${label} section will be available soon!`,
    });
  };

  const handleGameCategoryClick = (category: string) => {
    setSelectedGameCategory(category);
    toast({
      title: `${category} Selected`,
      description: `Browse ${category} guides and content`,
    });
  };

  const handleDiscoverClick = () => {
    toast({
      title: "Welcome to Nova Nexus!",
      description: "Exploring esports guides and player profiles",
    });
  };

  const handleLearnMoreClick = () => {
    toast({
      title: "About Nova Nexus",
      description: "Learn more about our esports mastery platform",
    });
  };

  const handlePlayerProfileClick = (playerName: string) => {
    toast({
      title: `${playerName} Profile`,
      description: `View detailed statistics and achievements for ${playerName}`,
    });
  };

  return (
    <div className="bg-transparent grid justify-items-center w-screen">
      <div className="overflow-hidden bg-[linear-gradient(0deg,rgba(17,13,57,1)_0%,rgba(17,13,57,1)_100%)] w-full max-w-[1280px] min-h-screen relative">
        {/* Background Elements */}
        <div className="absolute w-[2180px] h-[2591px] top-[-544px] left-[-492px]">
          <div className="absolute w-[2180px] h-[2591px] top-0 left-0">
            <img
              className="absolute w-[486px] h-[480px] top-[947px] left-[622px]"
              alt="Vector"
              src="/figmaAssets/vector.svg"
            />
            <img
              className="absolute w-[629px] h-[596px] top-[669px] left-[565px]"
              alt="Mesh holographic"
              src="/figmaAssets/mesh-holographic-gradients---dark-gradient-21.svg"
            />
            <img
              className="absolute w-[560px] h-[992px] top-[544px] left-[1212px]"
              alt="Mesh holographic"
              src="/figmaAssets/mesh-holographic-gradients---dark-gradient-17.svg"
            />
            <img
              className="absolute w-[2180px] h-[115px] top-[551px] left-0"
              alt="Vector"
              src="/figmaAssets/vector-60.svg"
            />
            <img
              className="absolute w-[579px] h-[1401px] top-[626px] left-[1193px] backdrop-blur-[5.7px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(5.7px)_brightness(100%)] object-cover"
              alt="Gaming character"
              src="/figmaAssets/4569226c92c8d3b2aa26bcde51a5a8a3-removebg-preview-1.png"
            />
          </div>
        </div>

        {/* Header */}
        <header className="relative z-10 flex items-center justify-between px-8 py-4">
          <img
            className="w-[199px] h-[199px] object-cover"
            alt="Nova logo"
            src="/figmaAssets/nova-logo-removebg-preview-2.png"
          />

          <nav className="flex items-center gap-8">
            {navigationItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                onClick={() => handleNavigationClick(item.label)}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={`h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] transition-all duration-200 hover:scale-105 cursor-pointer ${
                  activeNavItem === item.label
                    ? "text-white border-b border-white [text-shadow:0px_0px_14px_100px_#ffffff]"
                    : "text-[#ffffffb2] hover:text-white"
                }`}
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 flex flex-col items-center text-center px-8 py-16">
          <div className="mb-8">
            <div className="text-[64px] [-webkit-text-stroke:2px_#ffffff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent leading-[85.1px]">
              <span>BECOME</span>
              <span className="block">A</span>
            </div>
            <div className="text-[60.7px] [text-shadow:0px_4px_17px_#1ebbff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-white tracking-[1.21px] leading-[80.8px]">
              master
            </div>
            <div className="text-[41px] [-webkit-text-stroke:2px_#ffffff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent leading-[54.5px]">
              in
            </div>
            <div className="relative">
              <div className="text-[52.3px] [-webkit-text-stroke:1.19px_#85daff73] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent tracking-[0.52px] leading-[69.6px]">
                competitive
              </div>
              <div className="absolute top-1 left-0 text-[52.3px] [text-shadow:0px_1px_21px_#4e95ff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-white tracking-[0.52px] leading-[69.6px] shadow-blue-shad">
                competitive
              </div>
            </div>
            <div className="relative">
              <div className="text-[49.9px] [-webkit-text-stroke:1.13px_#85daff73] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent tracking-[0.50px] leading-[66.3px]">
                gaming
              </div>
              <div className="absolute top-1 left-0 text-[49.9px] [text-shadow:0px_1px_21px_#4e95ff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-white tracking-[0.50px] leading-[66.3px] shadow-blue-shad">
                gaming
              </div>
            </div>
          </div>

          <img
            className="w-[329px] h-[97px] mb-8"
            alt="Hero arrow"
            src="/figmaAssets/hero-arrow.png"
          />

          <p className="max-w-[468px] text-white text-3xl [font-family:'Smooch_Sans',Helvetica] font-medium leading-[35.2px] mb-8">
            Unlock the secrets of professional esports with our comprehensive
            guides, insider profiles, and up-to-the-minute updates.
          </p>

          <Button 
            onClick={handleDiscoverClick}
            data-testid="button-discover"
            className="h-auto bg-transparent border-0 p-0 relative transition-transform duration-200 hover:scale-105 cursor-pointer"
          >
            <img
              className="w-[282.25px] h-[81.25px]"
              alt="Discover button"
              src="/figmaAssets/vector-29.svg"
            />
            <span className="absolute inset-0 flex items-center justify-center text-white text-[16.8px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal tracking-[0] leading-[22.3px]">
              Discover
            </span>
          </Button>
        </section>

        {/* Who Are We Section */}
        <section className="relative z-10 px-8 py-16">
          <div className="flex items-center gap-8 mb-8">
            <img
              className="w-[394px] h-[387px] object-cover"
              alt="Symbol"
              src="/figmaAssets/symb-1.png"
            />
            <div>
              <img
                className="w-[273px] h-[15px] mb-4"
                alt="Vector"
                src="/figmaAssets/vector-23.svg"
              />
              <h2 className="text-white text-3xl [font-family:'Smooch_Sans',Helvetica] font-medium leading-[35.2px] mb-4">
                Who are we
              </h2>
              <p className="text-white text-2xl [font-family:'Venus_Rising-Regular',Helvetica] font-normal tracking-[2.16px] leading-[31.9px] mb-4">
                ESPORTS NEWBIES IS AN All-in-one guide TO mastery
              </p>
              <p className="text-white text-[26px] [font-family:'Smooch_Sans',Helvetica] font-normal leading-[26.8px] mb-8">
                <span>Welcome to </span>
                <span className="font-bold">NOVA NEXUS</span>
                <span>
                  , where the world of esports comes alive for everyone, from
                  enthusiastic newcomers to seasoned veterans.
                </span>
              </p>
              <Button 
                onClick={handleLearnMoreClick}
                data-testid="button-learn-more"
                className="h-auto bg-transparent border-0 p-0 relative transition-transform duration-200 hover:scale-105 cursor-pointer"
              >
                <img
                  className="w-[282.25px] h-[81.25px]"
                  alt="Learn More button"
                  src="/figmaAssets/vector-30-11.svg"
                />
                <span className="absolute inset-0 flex items-center justify-center text-white text-[15.3px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-center tracking-[0] leading-[20.4px]">
                  Learn More
                </span>
              </Button>
            </div>
          </div>
        </section>

        {/* E-Sports Guides Section */}
        <section className="relative z-10 px-8 py-16">
          <Card className="bg-transparent border-[3px] border-white shadow-[0px_2px_12px_#ffffff] opacity-80 p-8">
            <CardContent className="p-0">
              <img
                className="w-full h-[628px] object-cover blur-[10.5px] mb-8"
                alt="Background"
                src="/figmaAssets/1000-f-562269278-ykoiigmibpc0ikxxoteqnsmfn4uebkeu.png"
              />
              <div className="text-center">
                <h2 className="text-white text-3xl [font-family:'Smooch_Sans',Helvetica] font-medium leading-[35.2px] mb-4">
                  E-Sports Guides
                </h2>
                <h3 className="text-white text-[34px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-center tracking-[0.68px] leading-[45.2px] mb-8">
                  Become a competitive player
                </h3>
                <p className="text-white text-[26px] [font-family:'Smooch_Sans',Helvetica] font-medium text-center tracking-[0] leading-[26.8px] mb-8">
                  Get access to countless guides and articles about esports
                  games, to help you become your true, passionate successful
                  self way faster than the ones before!
                </p>
                <Button 
                  onClick={() => toast({ title: "Esports Guides", description: "Browse comprehensive gaming guides and tutorials" })}
                  data-testid="button-discover-guides"
                  className="h-auto bg-transparent border-0 p-0 relative transition-transform duration-200 hover:scale-105 cursor-pointer"
                >
                  <img
                    className="w-[282.25px] h-[81.25px]"
                    alt="Discover Guides button"
                    src="/figmaAssets/vector-30-9.svg"
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-white text-[15.3px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-center tracking-[0] leading-[20.4px]">
                    Discover Guides
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Top Ranked Players Section */}
        <section className="relative z-10 px-8 py-16">
          <div className="flex gap-8 mb-8">
            <img
              className="w-[601px] h-[596px]"
              alt="Mesh holographic"
              src="/figmaAssets/mesh-holographic-gradients---dark-gradient-19.svg"
            />
            <img
              className="w-[629px] h-[596px]"
              alt="Mesh holographic"
              src="/figmaAssets/mesh-holographic-gradients---dark-gradient-20.svg"
            />
          </div>

          <h2 className="text-white text-[35px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-center tracking-[0.70px] leading-[46.6px] mb-16">
            TOP RANKED PLAYERS
          </h2>

          <div className="grid grid-cols-4 gap-8">
            {topPlayers.map((player, index) => (
              <Card key={index} className="bg-transparent border-0 shadow-none">
                <CardContent className="p-0 relative">
                  <div
                    className="w-[270px] h-[317px] bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${player.background})` }}
                  >
                    <img
                      className="absolute top-[62px] left-[29px] w-[215px] h-[211px] object-cover"
                      alt={player.name}
                      src={player.image}
                    />

                    <div className="absolute bottom-[48px] left-1/2 transform -translate-x-1/2">
                      <div className="relative mb-2">
                        <img
                          className="w-[106px] h-[43px]"
                          alt="Rectangle"
                          src="/figmaAssets/rectangle-63.svg"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-white text-[28.1px] [font-family:'Smooch_Sans',Helvetica] font-bold text-center leading-[33.1px]">
                            {player.name}
                          </span>
                        </div>
                      </div>

                      <div className="relative">
                        <img
                          className="w-[220px] h-[43px]"
                          alt="Rectangle"
                          src="/figmaAssets/rectangle-64.svg"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-[#575757] text-[28.1px] [font-family:'Smooch_Sans',Helvetica] font-semibold leading-[33.1px]">
                            {player.game}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="link"
                    onClick={() => handlePlayerProfileClick(player.name)}
                    data-testid={`button-player-${player.name.toLowerCase()}`}
                    className="h-auto p-0 text-white text-[22px] [font-family:'Smooch_Sans',Helvetica] font-medium leading-[25.8px] underline mt-4 cursor-pointer hover:text-blue-300 transition-colors"
                  >
                    learn more
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              variant="link"
              onClick={() => toast({ title: "Player Profiles", description: "View all esports professional players" })}
              data-testid="button-see-more-players"
              className="h-auto p-0 text-white text-3xl [font-family:'Smooch_Sans',Helvetica] font-medium leading-[35.2px] underline cursor-pointer hover:text-blue-300 transition-colors"
            >
              See more
            </Button>
          </div>
        </section>

        {/* Latest Guides Section */}
        <section className="relative z-10 px-8 py-16">
          <div className="relative">
            <img
              className="w-full h-[202px]"
              alt="Vector"
              src="/figmaAssets/vector-54.svg"
            />
            <h2 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-[35px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-center tracking-[0.70px] leading-[46.6px]">
              LATEST GUIDES
            </h2>
          </div>

          <div className="flex flex-col gap-8 mt-16">
            {latestGuides.map((guide, index) => (
              <Card
                key={index}
                onClick={() => toast({ title: guide.title, description: `Read the complete guide for ${guide.game}` })}
                data-testid={`guide-${guide.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-transparent border-0 shadow-[0px_0px_13.5px_#df4ad8cc] cursor-pointer hover:scale-[1.02] transition-transform duration-200"
              >
                <CardContent className="p-0 flex items-center gap-8">
                  <div className="relative">
                    <img
                      className="w-[318px] h-[204px] object-cover"
                      alt={guide.title}
                      src={guide.image}
                    />
                    <img
                      className="absolute inset-0 w-[353px] h-[240px]"
                      alt="Vector frame"
                      src="/figmaAssets/vector-75-1.svg"
                    />
                    <img
                      className="absolute left-0 top-0 w-[77px] h-[205px]"
                      alt="Vector"
                      src="/figmaAssets/vector-76.svg"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <img className="h-9" alt="Game tag" src={guide.gameTag} />
                      <span className="text-[#575757] text-[23px] [font-family:'Smooch_Sans',Helvetica] font-semibold leading-[27.0px]">
                        {guide.game}
                      </span>
                    </div>

                    <h3 className="text-white text-[38.6px] [font-family:'Smooch_Sans',Helvetica] font-bold tracking-[1.16px] leading-[51.3px] mb-8">
                      {guide.title}
                    </h3>

                    <p className="text-white text-[25px] [font-family:'Smooch_Sans',Helvetica] font-medium leading-normal">
                      {guide.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <img
            className="w-full h-[232px] mt-16"
            alt="Vector"
            src="/figmaAssets/vector-55.svg"
          />
        </section>

        {/* Upcoming Matches Section */}
        <section className="relative z-10 px-8 py-16">
          <h2 className="text-white text-[35px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-center tracking-[0.70px] leading-[46.6px] mb-16">
            UPCOMING MATCHES
          </h2>

          <div className="flex flex-col gap-8">
            {upcomingMatches.map((match, index) => (
              <Card
                key={index}
                className="bg-transparent border-0 shadow-none w-full h-[291px]"
                style={{
                  backgroundImage: `url(${match.background})`,
                  backgroundSize: "100% 100%",
                }}
              >
                <CardContent className="p-0 flex items-center justify-between h-full px-16">
                  <div className="flex items-center gap-8">
                    <div className="text-white">
                      <div className="text-[84px] [font-family:'Smooch_Sans',Helvetica] font-bold leading-[70.1px]">
                        {match.time.split(":")[0]}
                      </div>
                      <div className="text-[44px] [font-family:'Smooch_Sans',Helvetica] font-normal leading-[36.7px]">
                        {match.time.split(":")[1]}
                      </div>
                    </div>

                    <div className="text-white text-[44px] [font-family:'Smooch_Sans',Helvetica] font-medium">
                      {match.team1}
                    </div>

                    <img
                      className="w-[165px] h-[162px] object-cover"
                      alt={match.team1}
                      src={match.team1Logo}
                    />
                  </div>

                  <div className="text-white text-[34px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal">
                    VS
                  </div>

                  <div className="flex items-center gap-8">
                    <img
                      className="w-[165px] h-[162px] object-cover"
                      alt={match.team2}
                      src={match.team2Logo}
                    />

                    <div className="text-white text-[44px] [font-family:'Smooch_Sans',Helvetica] font-medium">
                      {match.team2}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 px-8 py-16">
          <div className="relative">
            <div className="absolute w-[1328px] h-[845px] blur-[52px] bg-[linear-gradient(180deg,rgba(17,13,57,1)_0%,rgba(0,0,0,1)_100%)] opacity-40" />

            <div className="relative z-10 text-center">
              <div className="text-[54px] [-webkit-text-stroke:1px_transparent] bg-[linear-gradient(270deg,rgba(255,255,255,1)_14%,rgba(179,205,255,1)_41%,rgba(249,193,220,1)_100%)] [-webkit-background-clip:text] opacity-70 [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent tracking-[0] leading-[71.8px] mb-8">
                ESPORTS NEWBIES
              </div>

              <img
                className="w-[124px] h-[124px] object-cover mx-auto mb-8"
                alt="Nova logo"
                src="/figmaAssets/nova-logo-removebg-preview-2.png"
              />

              <div className="flex justify-center gap-8 mb-8">
                {gameCategories.map((category, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    onClick={() => handleGameCategoryClick(category)}
                    data-testid={`footer-game-${category.toLowerCase().replace(/\s+/g, '-')}`}
                    className="h-auto px-4 py-1 text-[26px] [font-family:'Smooch_Sans',Helvetica] font-medium text-[#ffffffb2] cursor-pointer hover:text-white hover:scale-105 transition-all duration-200"
                  >
                    {category}
                  </Button>
                ))}
              </div>

              <nav className="flex justify-center gap-8">
                {navigationItems.map((item, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    onClick={() => handleNavigationClick(item.label)}
                    data-testid={`footer-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`h-auto px-4 py-1 text-[26px] [font-family:'Smooch_Sans',Helvetica] font-medium cursor-pointer hover:scale-105 transition-all duration-200 ${
                      activeNavItem === item.label
                        ? "text-white border-b border-white [text-shadow:0px_0px_14px_100px_#ffffff]"
                        : "text-[#ffffffb2] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Button>
                ))}
              </nav>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
