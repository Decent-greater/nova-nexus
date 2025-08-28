import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const gameCategories = [
  "LEAGUE OF LEGENDS",
  "COUNTER STRIKE 2", 
  "DOTA 2",
  "VALORANT",
];

const allGuides = [
  {
    title: "BEST SETTINGS FOR LEAGUE OF LEGENDS",
    game: "LEAGUE OF LEGENDS",
    image: "/figmaAssets/dotaguide-1.png",
    description: "Master your League of Legends gameplay with optimal settings configuration. Learn professional setups used by top players.",
    difficulty: "Beginner",
    readTime: "5 min read"
  },
  {
    title: "BEST SETTINGS FOR DOTA 2",
    game: "DOTA 2", 
    image: "/figmaAssets/dotaguide-1-1.png",
    description: "Optimize your Dota 2 performance with the perfect settings guide. Includes keybinds and configurations used by pros.",
    difficulty: "Intermediate",
    readTime: "7 min read"
  },
  {
    title: "COUNTER STRIKE 2 CROSSHAIR GUIDE",
    game: "COUNTER STRIKE 2",
    image: "/figmaAssets/dotaguide-1.png", 
    description: "Perfect your aim with the ultimate crosshair customization guide. Find your ideal crosshair settings.",
    difficulty: "Beginner",
    readTime: "4 min read"
  },
  {
    title: "VALORANT AGENT TIER LIST 2024",
    game: "VALORANT",
    image: "/figmaAssets/dotaguide-1-1.png",
    description: "Stay ahead of the meta with our comprehensive agent tier list and strategy recommendations.",
    difficulty: "Advanced", 
    readTime: "10 min read"
  },
];

export const Guides = (): JSX.Element => {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const { toast } = useToast();

  const filteredGuides = selectedCategory === "ALL" 
    ? allGuides 
    : allGuides.filter(guide => guide.game === selectedCategory);

  const handleGuideClick = (guide: typeof allGuides[0]) => {
    toast({
      title: guide.title,
      description: `Opening ${guide.game} guide - ${guide.readTime}`,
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
            <Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-white border-b border-white" data-testid="nav-your-guide">YOUR GUIDE</Button>
            <Link href="/games"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-games">GAMES</Button></Link>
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
            GUIDES
          </div>
          <p className="text-white text-[26px] [font-family:'Smooch_Sans',Helvetica] font-medium max-w-2xl mx-auto">
            Master competitive gaming with our comprehensive guides and tutorials from professional players
          </p>
        </section>

        {/* Category Filter */}
        <section className="relative z-10 px-8 py-8">
          <div className="flex justify-center gap-4 mb-8">
            <Button
              onClick={() => setSelectedCategory("ALL")}
              data-testid="category-all"
              className={`px-6 py-3 text-[20px] [font-family:'Smooch_Sans',Helvetica] font-medium transition-all duration-200 ${
                selectedCategory === "ALL"
                  ? "bg-blue-600 text-white border-2 border-blue-400"
                  : "bg-transparent text-[#ffffffb2] border-2 border-gray-600 hover:text-white hover:border-blue-400"
              }`}
            >
              ALL GUIDES
            </Button>
            {gameCategories.map((category) => (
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

        {/* Guides Grid */}
        <main className="relative z-10 px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredGuides.map((guide, index) => (
              <Card
                key={index}
                onClick={() => handleGuideClick(guide)}
                data-testid={`guide-${guide.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-transparent border-0 shadow-[0px_0px_13.5px_#df4ad8cc] cursor-pointer hover:scale-[1.02] transition-transform duration-200"
              >
                <CardContent className="p-0 flex items-center gap-6">
                  <div className="relative">
                    <img
                      className="w-[250px] h-[160px] object-cover"
                      alt={guide.title}
                      src={guide.image}
                    />
                    <img
                      className="absolute inset-0 w-[280px] h-[190px]"
                      alt="Vector frame"
                      src="/figmaAssets/vector-75-1.svg"
                    />
                  </div>

                  <div className="flex-1 py-4">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded text-[14px] [font-family:'Smooch_Sans',Helvetica] font-semibold">
                        {guide.game}
                      </span>
                      <span className="text-[#ffffffb2] text-[14px] [font-family:'Smooch_Sans',Helvetica]">
                        {guide.difficulty}
                      </span>
                      <span className="text-[#ffffffb2] text-[14px] [font-family:'Smooch_Sans',Helvetica]">
                        {guide.readTime}
                      </span>
                    </div>

                    <h3 className="text-white text-[24px] [font-family:'Smooch_Sans',Helvetica] font-bold leading-[28px] mb-4">
                      {guide.title}
                    </h3>

                    <p className="text-white text-[18px] [font-family:'Smooch_Sans',Helvetica] font-normal leading-[22px]">
                      {guide.description}
                    </p>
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