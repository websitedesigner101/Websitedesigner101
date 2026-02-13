import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Contact from "@/pages/contact";
import MedicalAbortion from "@/pages/services/medical-abortion";
import SurgicalAbortion from "@/pages/services/surgical-abortion";
import WombCleaning from "@/pages/services/womb-cleaning";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contact" component={Contact} />
      <Route path="/services/medical-abortion" component={MedicalAbortion} />
      <Route path="/services/surgical-abortion" component={SurgicalAbortion} />
      <Route path="/services/womb-cleaning" component={WombCleaning} />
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
