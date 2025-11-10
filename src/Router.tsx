// src/router/router.tsx
import { createBrowserRouter } from "react-router";
import App from "./App";


// Pages
import { HomePage } from "./pages/HomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { MarketplacePage } from "./pages/MarketplacePage";
import { ImpactPage } from "./pages/ImpactPage";
import { TechPage } from "./pages/TechPage";
import { AIAgentPage } from "./pages/AIAgentPage";
import { BuildPage } from "./pages/BuildPage";
import { PilotPage } from "./pages/PilotPage";
import { ExecutionPage } from "./pages/ExecutionPage";
import { TeamPage } from "./pages/TeamPage";
import { ContactPage } from "./pages/ContactPage";
import { ForStakeholdersPage } from "./pages/ForStakeholdersPage";
import { DesignSystemPage } from "./pages/DesignSystemPage";
import { SignInPage } from "./shared/JoinWebsite/SignInPage";
import { SignUpPage } from "./shared/JoinWebsite/SignUpPage";
import NotFound from "./shared/NotFound";
import AuthLayouts from "./shared/JoinWebsite/Auth/AuthLayouts";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // ✅ layout
    children: [
      { index: true, element: <HomePage onNavigate={(page: string) => { window.location.pathname = page.startsWith('/') ? page : `/${page}`; }} /> },

      { path: "marketplace", element: <MarketplacePage /> },
      { path: "pilot", element: <PilotPage onNavigate={(page: string) => { window.location.pathname = page.startsWith('/') ? page : `/${page}`; }} /> },
      { path: "execution", element: <ExecutionPage /> },
      { path: "team", element: <TeamPage onNavigate={(page: string) => { window.location.pathname = page.startsWith('/') ? page : `/${page}`; }} /> },
      { path: "contact", element: <ContactPage /> },
      { path: "for-stakeholders", element: <ForStakeholdersPage onNavigate={(page: string) => { window.location.pathname = page.startsWith('/') ? page : `/${page}`; }} /> },
      { path: "design-system", element: <DesignSystemPage /> },
      
    ],
  },
  {
     path: "/auth",
    element: <AuthLayouts></AuthLayouts>, // ✅ layout for auth pages
    children: [
     { path: "signin", element: <SignInPage onNavigate={(page: string) => { window.location.pathname = page.startsWith('/') ? page : `/${page}`; }} /> },
      { path: "signup", element: <SignUpPage onNavigate={(page: string) => { window.location.pathname = page.startsWith('/') ? page : `/${page}`; }} /> },
    ],
  },
  {
     path: "dashboard",
      element: <DashboardPage />,
      children: [

      { path: "impact", element: <ImpactPage /> },
      { path: "tech", element: <TechPage /> },
      { path: "ai-agent", element: <AIAgentPage /> },
      { path: "build", element: <BuildPage /> },
      ],
 },
  {
    path: "*",
    element: <NotFound />, // fallback route
  },
]);
