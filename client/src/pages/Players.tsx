import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const allPlayers = [
  {
    name: "FAKER",
    game: "LEAGUE OF LEGENDS",
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1.png",
    background: "/figmaAssets/group-13.png",
    team: "T1",
    achievements: ["3x World Champion", "2x MSI Champion", "10x LCK Champion"],
    description: "The undisputed GOAT of League of Legends, known for his incredible mechanics and game sense."
  },
  {
    name: "BARRETO",
    game: "EASPORTS FIFA", 
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1-1.png",
    background: "/figmaAssets/group-13-1.png",
    team: "Team Gullit",
    achievements: ["FIFA eWorld Cup Winner", "FUT Champions Cup Winner"],
    description: "Professional FIFA player dominating the competitive scene with exceptional skill."
  },
  {
    name: "CERITH",
    game: "eFOOTBALL",
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1-2.png", 
    background: "/figmaAssets/group-13-2.png",
    team: "eFootball Elite",
    achievements: ["eFootball Championship Winner", "Regional Champion"],
    description: "Rising star in the eFootball competitive scene with incredible technical ability."
  },
  {
    name: "JEEMZZ", 
    game: "PUBG",
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1-3.png",
    background: "/figmaAssets/group-13-3.png", 
    team: "FaZe Clan",
    achievements: ["PUBG Global Championship Winner", "Multiple Tournament Victor"],
    description: "Elite PUBG player known for strategic gameplay and clutch performances."
  },
  {
    name: "S1MPLE",
    game: "COUNTER STRIKE 2",
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1.png",
    background: "/figmaAssets/group-13.png",
    team: "NAVI",
    achievements: ["Major Champion", "HLTV #1 Player", "Multiple MVP Awards"],
    description: "One of the greatest CS players of all time with unmatched individual skill."
  },
  {
    name: "TENZ",
    game: "VALORANT", 
    image: "/figmaAssets/faker-t1-worlds-2022-removebg-preview-1-1.png",
    background: "/figmaAssets/group-13-1.png",
    team: "Sentinels",
    achievements: ["VCT Masters Winner", "First Strike Champion"],
    description: "Former CS:GO pro turned VALORANT superstar with incredible aim and game sense."
  }
];

export const Players = (): JSX.Element => {
  const [selectedGame, setSelectedGame] = useState("ALL");
  const { toast } = useToast();

  const games = ["ALL", "LEAGUE OF LEGENDS", "COUNTER STRIKE 2", "VALORANT", "PUBG", "EASPORTS FIFA", "eFOOTBALL"];
  
  const filteredPlayers = selectedGame === "ALL" 
    ? allPlayers 
    : allPlayers.filter(player => player.game === selectedGame);

  const handlePlayerClick = (player: typeof allPlayers[0]) => {
    toast({
      title: `${player.name} Profile`,
      description: `View detailed statistics and achievements for ${player.name} from ${player.team}`,
    });
  };

  return (
    <div className="bg-transparent grid justify-items-center w-screen">
      <div className="overflow-hidden bg-[linear-gradient(0deg,rgba(17,13,57,1)_0%,rgba(17,13,57,1)_100%)] w-full max-w-[1280px] min-h-screen relative">
        {/* Header Navigation */}
        <header className="relative z-10 flex items-center justify-between px-8 py-4">
          <Link href="/">
            <img
              className="w-[199px] h-[199px] object-cover cursor-pointer"
              alt="Nova logo"
              src="/figmaAssets/nova-logo-removebg-preview-2.png"
            />
          </Link>

          <nav className="flex items-center gap-8">
            <Link href="/"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-home">HOME</Button></Link>
            <Link href="/about"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-about-us">ABOUT US</Button></Link>
            <Link href="/guides"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-your-guide">YOUR GUIDE</Button></Link>
            <Link href="/games"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-games">GAMES</Button></Link>
            <Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-white border-b border-white" data-testid="nav-player-profiles">PLAYER PROFILES</Button>
            <Link href="/contact"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-contact-us">CONTACT US</Button></Link>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 text-center px-8 py-16">
          <h1 className="text-[64px] [-webkit-text-stroke:2px_#ffffff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent leading-[85.1px] mb-4">
            TOP RANKED
          </h1>
          <div className="text-[49.9px] [text-shadow:0px_1px_21px_#4e95ff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-white tracking-[0.50px] leading-[66.3px] mb-8">
            PLAYERS
          </div>
          <p className="text-white text-[26px] [font-family:'Smooch_Sans',Helvetica] font-medium max-w-2xl mx-auto">
            Learn from the best esports professionals and discover what makes them champions
          </p>
        </section>

        {/* Game Filter */}
        <section className="relative z-10 px-8 py-8">
          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {games.map((game) => (
              <Button
                key={game}
                onClick={() => setSelectedGame(game)}
                data-testid={`filter-${game.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-4 py-2 text-[16px] [font-family:'Smooch_Sans',Helvetica] font-medium transition-all duration-200 ${
                  selectedGame === game
                    ? "bg-blue-600 text-white border-2 border-blue-400"
                    : "bg-transparent text-[#ffffffb2] border-2 border-gray-600 hover:text-white hover:border-blue-400"
                }`}
              >
                {game}
              </Button>
            ))}
          </div>
        </section>

        {/* Players Grid */}
        <main className="relative z-10 px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlayers.map((player, index) => (
              <Card 
                key={index} 
                onClick={() => handlePlayerClick(player)}
                data-testid={`player-${player.name.toLowerCase()}`}
                className="bg-transparent border-0 shadow-none cursor-pointer hover:scale-105 transition-transform duration-200"
              >
                <CardContent className="p-0 relative">
                  <div
                    className="w-full h-[350px] bg-cover bg-center relative rounded-lg"
                    style={{ backgroundImage: `url(${player.background})` }}
                  >
                    <img
                      className="absolute top-[50px] left-1/2 transform -translate-x-1/2 w-[200px] h-[200px] object-cover"
                      alt={player.name}
                      src={player.image}
                    />

                    <div className="absolute bottom-[40px] left-1/2 transform -translate-x-1/2 text-center">
                      <div className="relative mb-2">
                        <img
                          className="w-[120px] h-[50px] mx-auto"
                          alt="Rectangle"
                          src="/figmaAssets/rectangle-63.svg"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-white text-[24px] [font-family:'Smooch_Sans',Helvetica] font-bold text-center">
                            {player.name}
                          </span>
                        </div>
                      </div>

                      <div className="relative">
                        <img
                          className="w-[200px] h-[50px] mx-auto"
                          alt="Rectangle"
                          src="/figmaAssets/rectangle-64.svg"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-[#575757] text-[20px] [font-family:'Smooch_Sans',Helvetica] font-semibold">
                            {player.game}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 text-center">
                    <div className="text-blue-400 text-[18px] [font-family:'Smooch_Sans',Helvetica] font-semibold mb-2">
                      {player.team}
                    </div>
                    <p className="text-white text-[16px] [font-family:'Smooch_Sans',Helvetica] font-normal mb-4">
                      {player.description}
                    </p>
                    <div className="text-left">
                      <h4 className="text-white text-[18px] [font-family:'Smooch_Sans',Helvetica] font-bold mb-2">
                        Key Achievements:
                      </h4>
                      <ul className="text-[#ffffffb2] text-[14px] [font-family:'Smooch_Sans',Helvetica]">
                        {player.achievements.map((achievement, idx) => (
                          <li key={idx} className="mb-1">• {achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 px-8 py-16 mt-16">
          <div className="text-center">
            <div className="text-[54px] [-webkit-text-stroke:1px_transparent] bg-[linear-gradient(270deg,rgba(255,255,255,1)_14%,rgba(179,205,255,1)_41%,rgba(249,193,220,1)_100%)] [-webkit-background-clip:text] opacity-70 [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent tracking-[0] leading-[71.8px] mb-8">
              NOVA NEXUS
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};