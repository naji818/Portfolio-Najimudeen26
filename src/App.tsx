import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ZeroTrustArticle from "./pages/articles/zero-trust-architecture";
import SecuringCiCd from "./pages/articles/securing-ci-cd-pipelines";
import EndpointSecurity from "./pages/articles/future-of-endpoint-security";
import MultiCloud from "./pages/articles/multi-cloud-strategy-best-practices";
import ServerlessSecurity from "./pages/articles/serverless-security-considerations";
import CloudCost from "./pages/articles/cloud-cost-optimization-techniques";
import PostQuantum from "./pages/articles/post-quantum-cryptography-readiness";
import QuantumCloud from "./pages/articles/quantum-computing-and-cloud-security";
import QKD from "./pages/articles/understanding-quantum-key-distribution";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />

            {/* Article pages */}
            <Route path="/articles/zero-trust-architecture" element={<ZeroTrustArticle />} />
            <Route path="/articles/securing-ci-cd-pipelines" element={<SecuringCiCd />} />
            <Route path="/articles/future-of-endpoint-security" element={<EndpointSecurity />} />
            <Route path="/articles/multi-cloud-strategy-best-practices" element={<MultiCloud />} />
            <Route path="/articles/serverless-security-considerations" element={<ServerlessSecurity />} />
            <Route path="/articles/cloud-cost-optimization-techniques" element={<CloudCost />} />

            {/* Quantum articles */}
            <Route path="/articles/post-quantum-cryptography-readiness" element={<PostQuantum />} />
            <Route path="/articles/quantum-computing-and-cloud-security" element={<QuantumCloud />} />
            <Route path="/articles/understanding-quantum-key-distribution" element={<QKD />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
