import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const AboutUs = (): JSX.Element => {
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
            <Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-white border-b border-white" data-testid="nav-about-us">ABOUT US</Button>
            <Link href="/guides"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-your-guide">YOUR GUIDE</Button></Link>
            <Link href="/games"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-games">GAMES</Button></Link>
            <Link href="/players"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-player-profiles">PLAYER PROFILES</Button></Link>
            <Link href="/contact"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-contact-us">CONTACT US</Button></Link>
          </nav>
        </header>

        {/* About Us Content */}
        <main className="relative z-10 px-8 py-16">
          <div className="text-center mb-16">
            <h1 className="text-[64px] [-webkit-text-stroke:2px_#ffffff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent leading-[85.1px] mb-8">
              ABOUT US
            </h1>
            <div className="text-[49.9px] [text-shadow:0px_1px_21px_#4e95ff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-white tracking-[0.50px] leading-[66.3px]">
              Nova Nexus
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-transparent border-[3px] border-white shadow-[0px_2px_12px_#ffffff] opacity-80 p-8 mb-12">
              <CardContent className="p-0">
                <div className="flex items-center gap-8 mb-8">
                  <img
                    className="w-[394px] h-[387px] object-cover"
                    alt="Symbol"
                    src="/figmaAssets/symb-1.png"
                  />
                  <div>
                    <h2 className="text-white text-[38px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal tracking-[2.16px] leading-[31.9px] mb-4">
                      OUR MISSION
                    </h2>
                    <p className="text-white text-[26px] [font-family:'Smooch_Sans',Helvetica] font-normal leading-[26.8px] mb-8">
                      Welcome to <span className="font-bold">NOVA NEXUS</span>, where the world of esports comes alive for everyone, from enthusiastic newcomers to seasoned veterans. We are dedicated to providing comprehensive guides, expert insights, and up-to-the-minute updates that help aspiring gamers master competitive gaming.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-transparent border-[2px] border-blue-400 shadow-[0px_2px_12px_#1ebbff] opacity-90 p-6">
                <CardContent className="p-0">
                  <h3 className="text-white text-[32px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal mb-4">
                    OUR VISION
                  </h3>
                  <p className="text-white text-[22px] [font-family:'Smooch_Sans',Helvetica] font-normal leading-[24px]">
                    To become the ultimate destination for esports mastery, empowering every gamer to reach their full competitive potential through expert guidance and community support.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-transparent border-[2px] border-purple-400 shadow-[0px_2px_12px_#df4ad8] opacity-90 p-6">
                <CardContent className="p-0">
                  <h3 className="text-white text-[32px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal mb-4">
                    OUR VALUES
                  </h3>
                  <p className="text-white text-[22px] [font-family:'Smooch_Sans',Helvetica] font-normal leading-[24px]">
                    Excellence, authenticity, and community. We believe in providing only the highest quality content from verified professionals and fostering a supportive gaming community.
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-transparent border-[3px] border-white shadow-[0px_2px_12px_#ffffff] opacity-80 p-8">
              <CardContent className="p-0">
                <h2 className="text-white text-[35px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-center tracking-[0.70px] leading-[46.6px] mb-8">
                  WHAT WE OFFER
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <h4 className="text-white text-[28px] [font-family:'Smooch_Sans',Helvetica] font-bold mb-4">
                      Expert Guides
                    </h4>
                    <p className="text-white text-[20px] [font-family:'Smooch_Sans',Helvetica] font-normal">
                      Comprehensive tutorials and strategies from professional players
                    </p>
                  </div>
                  <div>
                    <h4 className="text-white text-[28px] [font-family:'Smooch_Sans',Helvetica] font-bold mb-4">
                      Player Profiles
                    </h4>
                    <p className="text-white text-[20px] [font-family:'Smooch_Sans',Helvetica] font-normal">
                      In-depth analysis of top esports professionals and their techniques
                    </p>
                  </div>
                  <div>
                    <h4 className="text-white text-[28px] [font-family:'Smooch_Sans',Helvetica] font-bold mb-4">
                      Live Updates
                    </h4>
                    <p className="text-white text-[20px] [font-family:'Smooch_Sans',Helvetica] font-normal">
                      Real-time match schedules and tournament coverage
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 px-8 py-16 mt-16">
          <div className="text-center">
            <div className="text-[54px] [-webkit-text-stroke:1px_transparent] bg-[linear-gradient(270deg,rgba(255,255,255,1)_14%,rgba(179,205,255,1)_41%,rgba(249,193,220,1)_100%)] [-webkit-background-clip:text] opacity-70 [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent tracking-[0] leading-[71.8px] mb-8">
              NOVA NEXUS
            </div>
            <p className="text-white text-[20px] [font-family:'Smooch_Sans',Helvetica] font-normal mb-8">
              Your gateway to esports mastery
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};