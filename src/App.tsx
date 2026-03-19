import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { useEffect } from "react";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    let rafId: number;
    
    const fixButtons = () => {
      if (typeof document === 'undefined') return;
      
      document.querySelectorAll("button").forEach((btn: HTMLButtonElement) => {
        const text = btn.textContent?.trim();
        if (!text || btn.parentElement?.tagName === 'A') return;

        let href = '';
        switch (text) {
          case "Escolher e-CNPJ A1":
            href = "https://loja.infinitepay.io/upinteligenciadigital/asi9738-certificado-digital-a1-e-cnpj-validade-1";
            break;
          case "Escolher e-CNPJ A3 Token":
            href = "https://loja.infinitepay.io/upinteligenciadigital/itq0677-certificado-digital-e-cnpj-a3-validade-3-a";
            break;
          case "Escolher e-CNPJ A3 Cartão":
            href = "https://loja.infinitepay.io/upinteligenciadigital/iwm1834-certificado-digital-e-cnpj-a3-validade-3-a";
            break;
          default:
            return;
        }

        if (!btn.closest('a')) {
          const link = document.createElement("a");
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.style.cssText = `
            display: block !important;
            margin: 12px auto !important;
            max-width: 300px !important;
            text-decoration: none !important;
            line-height: 1 !important;
          `;
          
          const btnClone = btn.cloneNode(true) as HTMLButtonElement;
          link.appendChild(btnClone);
          btn.replaceWith(link);
        }
      });
    };

    const loop = () => {
      fixButtons();
      rafId = requestAnimationFrame(loop);
    };
    
    requestAnimationFrame(loop);
    
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
