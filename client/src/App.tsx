import React from "react";
import Header from "./components/Header/Header.tsx";
import Footer from "./components/Footer/Footer.tsx";
import "./App.css";
import MainNav from "./components/MainNav/MainNav.tsx";
import SiteSearchIndex from "./components/SiteSearchIndex/SiteSearchIndex.tsx";
import {AppRoutes} from "@/router/AppRoutes.tsx";

const App: React.FC = () => {
  return (
    <div className="app-container">
      <Header />
      <MainNav />
      <main>
        <AppRoutes />
      </main>
      <Footer />
      <SiteSearchIndex />
    </div>
  );
};

export default App;
