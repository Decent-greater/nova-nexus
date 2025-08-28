import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const gamesList = [
  {
    name: "LEAGUE OF LEGENDS",
    description: "The world's most popular MOBA with strategic depth and competitive gameplay",
    image: "/figmaAssets/dotaguide-1.png",
    playerCount: "180M+",
    difficulty: "Medium",
    category: "MOBA"
  },
  {
    name: "COUNTER STRIKE 2",
    description: "The ultimate tactical FPS featuring precise gunplay and strategic teamwork",
    image: "/figmaAssets/dotaguide-1-1.png", 
    playerCount: "35M+",
    difficulty: "High",
    category: "FPS"
  },
  {
    name: "DOTA 2",
    description: "The most complex MOBA with the highest skill ceiling in esports",
    image: "/figmaAssets/dotaguide-1.png",
    playerCount: "12M+", 
    difficulty: "Very High",
    category: "MOBA"
  },
  {
    name: "VALORANT",
    description: "Modern tactical shooter combining precise gunplay with unique agent abilities",
    image: "/figmaAssets/dotaguide-1-1.png",
    playerCount: "25M+",
    difficulty: "Medium",
    category: "FPS"
  },
  {
    name: "APEX LEGENDS",
    description: "Fast-paced battle royale with unique legends and abilities",
    image: "/figmaAssets/dotaguide-1.png",
    playerCount: "100M+",
    difficulty: "Medium",
    category: "Battle Royale"
  },
  {
    name: "ROCKET LEAGUE",
    description: "High-octane combination of arcade-style soccer and vehicular mayhem",
    image: "/figmaAssets/dotaguide-1-1.png",
    playerCount: "75M+",
    difficulty: "Medium",
    category: "Sports"
  }
];

export const Games = (): JSX.Element => {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const { toast } = useToast();

  const categories = ["ALL", "MOBA", "FPS", "Battle Royale", "Sports"];
  
  const filteredGames = selectedCategory === "ALL" 
    ? gamesList 
    : gamesList.filter(game => game.category === selectedCategory);

  const handleGameClick = (game: typeof gamesList[0]) => {
    toast({
      title: game.name,
      description: `Explore ${game.name} guides and professional content`,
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
            <Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-white border-b border-white" data-testid="nav-games">GAMES</Button>
            <Link href="/players"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-player-profiles">PLAYER PROFILES</Button></Link>
            <Link href="/contact"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-contact-us">CONTACT US</Button></Link>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 text-center px-8 py-16">
          <h1 className="text-[64px] [-webkit-text-stroke:2px_#ffffff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent leading-[85.1px] mb-4">
            ESPORTS
          </h1>
          <div className="text-[49.9px] [text-shadow:0px_1px_21px_#4e95ff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-white tracking-[0.50px] leading-[66.3px] mb-8">
            GAMES
          </div>
          <p className="text-white text-[26px] [font-family:'Smooch_Sans',Helvetica] font-medium max-w-2xl mx-auto">
            Discover the most popular competitive games and start your journey to mastery
          </p>
        </section>

        {/* Category Filter */}
        <section className="relative z-10 px-8 py-8">
          <div className="flex justify-center gap-4 mb-8 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                data-testid={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-6 py-3 text-[18px] [font-family:'Smooch_Sans',Helvetica] font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white border-2 border-blue-400"
                    : "bg-transparent text-[#ffffffb2] border-2 border-gray-600 hover:text-white hover:border-blue-400"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </section>

        {/* Games Grid */}
        <main className="relative z-10 px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGames.map((game, index) => (
              <Card
                key={index}
                onClick={() => handleGameClick(game)}
                data-testid={`game-${game.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-transparent border-[2px] border-blue-400 shadow-[0px_0px_13.5px_#1ebbff] cursor-pointer hover:scale-[1.05] transition-all duration-200 hover:shadow-[0px_0px_20px_#1ebbff]"
              >
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <img
                      className="w-full h-[200px] object-cover rounded"
                      alt={game.name}
                      src={game.image}
                    />
                    <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-[12px]">
                      {game.category}
                    </div>
                  </div>

                  <h3 className="text-white text-[24px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal leading-[28px] mb-3">
                    {game.name}
                  </h3>

                  <p className="text-white text-[16px] [font-family:'Smooch_Sans',Helvetica] font-normal leading-[20px] mb-4">
                    {game.description}
                  </p>

                  <div className="flex justify-between items-center">
                    <div className="text-[14px]">
                      <span className="text-[#ffffffb2] [font-family:'Smooch_Sans',Helvetica]">Players: </span>
                      <span className="text-white [font-family:'Smooch_Sans',Helvetica] font-semibold">{game.playerCount}</span>
                    </div>
                    <div className="text-[14px]">
                      <span className="text-[#ffffffb2] [font-family:'Smooch_Sans',Helvetica]">Difficulty: </span>
                      <span className={`[font-family:'Smooch_Sans',Helvetica] font-semibold ${
                        game.difficulty === "Very High" ? "text-red-400" :
                        game.difficulty === "High" ? "text-orange-400" :
                        game.difficulty === "Medium" ? "text-yellow-400" : "text-green-400"
                      }`}>{game.difficulty}</span>
                    </div>
                  </div>

                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white [font-family:'Smooch_Sans',Helvetica] font-semibold">
                    View Guides
                  </Button>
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