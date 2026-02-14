import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense, lazy } from "react";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

// Lazy load pages for faster initial load
const Home = lazy(() => import("@/pages/home"));
const Contact = lazy(() => import("@/pages/contact"));
const MedicalAbortion = lazy(() => import("@/pages/services/medical-abortion"));
const SurgicalAbortion = lazy(() => import("@/pages/services/surgical-abortion"));
const WombCleaning = lazy(() => import("@/pages/services/womb-cleaning"));
const NotFound = lazy(() => import("@/pages/not-found"));

function Router() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/contact" component={Contact} />
        <Route path="/services/medical-abortion" component={MedicalAbortion} />
        <Route path="/services/surgical-abortion" component={SurgicalAbortion} />
        <Route path="/services/womb-cleaning" component={WombCleaning} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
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
