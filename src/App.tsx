import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AssociacaoPage from "./pages/AssociacaoPage";
import AtividadesPage from "./pages/AtividadesPage";
import ExposicoesPage from "./pages/ExposicoesPage";
import AnilhasPage from "./pages/AnilhasPage";
import ContactosPage from "./pages/ContactosPage";

type Page = "inicio" | "associacao" | "atividades" | "exposicoes" | "anilhas" | "contactos";

function getPageFromHash(): Page {
  const route = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  const validPages: Page[] = ["inicio", "associacao", "atividades", "exposicoes", "anilhas", "contactos"];
  return validPages.includes(route as Page) ? (route as Page) : "inicio";
}

export default function App() {
  const [page, setPage] = useState<Page>(getPageFromHash);

  useEffect(() => {
    const updatePage = () => setPage(getPageFromHash());
    window.addEventListener("hashchange", updatePage);
    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [page]);

  const pageContent = {
    inicio: <HomePage />,
    associacao: <AssociacaoPage />,
    atividades: <AtividadesPage />,
    exposicoes: <ExposicoesPage />,
    anilhas: <AnilhasPage />,
    contactos: <ContactosPage />,
  }[page];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1 pt-16 md:pt-20">{pageContent}</main>
      <Footer />
    </div>
  );
}
