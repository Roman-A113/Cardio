import React from "react";
import Header from "@/widgets/header";
import Footer from "@/widgets/footer";
import "./App.css";
import MainNav from "@/widgets/main-nav";
import SiteSearchIndex from "@/app/SiteSearchIndex.tsx";
import {AppRoutes} from "@/app/router/AppRoutes.tsx";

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
