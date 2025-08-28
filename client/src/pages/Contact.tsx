import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const Contact = (): JSX.Element => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you soon!",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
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
            <Link href="/players"><Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-[#ffffffb2] hover:text-white transition-colors" data-testid="nav-player-profiles">PLAYER PROFILES</Button></Link>
            <Button variant="ghost" className="h-auto px-4 py-1 text-[26px] font-medium [font-family:'Smooch_Sans',Helvetica] text-white border-b border-white" data-testid="nav-contact-us">CONTACT US</Button>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 text-center px-8 py-16">
          <h1 className="text-[64px] [-webkit-text-stroke:2px_#ffffff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-transparent leading-[85.1px] mb-4">
            CONTACT
          </h1>
          <div className="text-[49.9px] [text-shadow:0px_1px_21px_#4e95ff] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-white tracking-[0.50px] leading-[66.3px] mb-8">
            US
          </div>
          <p className="text-white text-[26px] [font-family:'Smooch_Sans',Helvetica] font-medium max-w-2xl mx-auto">
            Have questions about esports or want to join our community? Get in touch with us!
          </p>
        </section>

        {/* Contact Content */}
        <main className="relative z-10 px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="bg-transparent border-[3px] border-white shadow-[0px_2px_12px_#ffffff] opacity-90 p-8">
              <CardContent className="p-0">
                <h2 className="text-white text-[35px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal text-center tracking-[0.70px] leading-[46.6px] mb-8">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      data-testid="input-name"
                      className="bg-transparent border-2 border-gray-600 text-white placeholder-[#ffffffb2] text-[18px] [font-family:'Smooch_Sans',Helvetica] focus:border-blue-400 focus:ring-blue-400"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      data-testid="input-email"
                      className="bg-transparent border-2 border-gray-600 text-white placeholder-[#ffffffb2] text-[18px] [font-family:'Smooch_Sans',Helvetica] focus:border-blue-400 focus:ring-blue-400"
                    />
                  </div>
                  <div>
                    <Input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      data-testid="input-subject"
                      className="bg-transparent border-2 border-gray-600 text-white placeholder-[#ffffffb2] text-[18px] [font-family:'Smooch_Sans',Helvetica] focus:border-blue-400 focus:ring-blue-400"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      data-testid="input-message"
                      className="bg-transparent border-2 border-gray-600 text-white placeholder-[#ffffffb2] text-[18px] [font-family:'Smooch_Sans',Helvetica] focus:border-blue-400 focus:ring-blue-400 resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    data-testid="button-send-message"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-[20px] [font-family:'Smooch_Sans',Helvetica] font-semibold py-3 transition-all duration-200 hover:scale-105"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <Card className="bg-transparent border-[2px] border-blue-400 shadow-[0px_2px_12px_#1ebbff] opacity-90 p-6">
                <CardContent className="p-0">
                  <h3 className="text-white text-[28px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal mb-4">
                    Get in Touch
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-[14px]">✉</span>
                      </div>
                      <div>
                        <p className="text-white text-[18px] [font-family:'Smooch_Sans',Helvetica] font-semibold">
                          Email
                        </p>
                        <p className="text-[#ffffffb2] text-[16px] [font-family:'Smooch_Sans',Helvetica]">
                          contact@novanexus.com
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-[14px]">📱</span>
                      </div>
                      <div>
                        <p className="text-white text-[18px] [font-family:'Smooch_Sans',Helvetica] font-semibold">
                          Discord
                        </p>
                        <p className="text-[#ffffffb2] text-[16px] [font-family:'Smooch_Sans',Helvetica]">
                          discord.gg/novanexus
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-[14px]">🌐</span>
                      </div>
                      <div>
                        <p className="text-white text-[18px] [font-family:'Smooch_Sans',Helvetica] font-semibold">
                          Social Media
                        </p>
                        <p className="text-[#ffffffb2] text-[16px] [font-family:'Smooch_Sans',Helvetica]">
                          @novanexus_esports
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-transparent border-[2px] border-purple-400 shadow-[0px_2px_12px_#df4ad8] opacity-90 p-6">
                <CardContent className="p-0">
                  <h3 className="text-white text-[28px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal mb-4">
                    Community Guidelines
                  </h3>
                  <ul className="text-white text-[16px] [font-family:'Smooch_Sans',Helvetica] space-y-2">
                    <li>• Be respectful to all community members</li>
                    <li>• Share knowledge and help others improve</li>
                    <li>• No spam or self-promotion without permission</li>
                    <li>• Keep discussions relevant to esports</li>
                    <li>• Follow platform-specific rules and guidelines</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-transparent border-[2px] border-green-400 shadow-[0px_2px_12px_#4ade80] opacity-90 p-6">
                <CardContent className="p-0">
                  <h3 className="text-white text-[28px] [font-family:'Venus_Rising-Regular',Helvetica] font-normal mb-4">
                    Business Inquiries
                  </h3>
                  <p className="text-white text-[16px] [font-family:'Smooch_Sans',Helvetica] leading-[20px]">
                    For partnerships, sponsorships, or business collaborations, please reach out via email with "BUSINESS" in the subject line.
                  </p>
                </CardContent>
              </Card>
            </div>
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