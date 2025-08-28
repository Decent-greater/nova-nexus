import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { HomeWithHero } from "@/pages/HomeWithHero";
import { AboutUs } from "@/pages/AboutUs";
import { Guides } from "@/pages/Guides";
import { Games } from "@/pages/Games";
import { Players } from "@/pages/Players";
import { Contact } from "@/pages/Contact";

function Router() {
  return (
    <Switch>
      {/* Add pages below */}
      <Route path="/" component={HomeWithHero} />
      <Route path="/about" component={AboutUs} />
      <Route path="/guides" component={Guides} />
      <Route path="/games" component={Games} />
      <Route path="/players" component={Players} />
      <Route path="/contact" component={Contact} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
