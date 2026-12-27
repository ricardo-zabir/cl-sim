import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Home from "./pages/Home";
import CopaLibertadoresSimulator from "./pages/CopaLibertadoresSimulator";
import CopaLibertadores2027Simulator from "./pages/CopaLibertadores2027Simulator";
import CopaSulAmericanaSimulator from "./pages/CopaSulAmericanaSimulator";
import CopaDoBrasilSimulator from "./pages/CopaDoBrasilSimulator";
import ChampionsLeagueSimulator from "./pages/ChampionsLeagueSimulator";
import BrasileiraoSimulator from "./pages/BrasileiraoSimulator";
import ClausuraSimulator from "./pages/ClausuraSimulator";
import EuropaLeagueSimulator from "./pages/EuropaLeagueSimulator";
import PremierLeagueSimulator from "./pages/PremierLeagueSimulator";
import WorldCup2026Simulator from "./pages/WorldCup2026Simulator";
import Gauchao2027Simulator from "./pages/Gauchao2027Simulator";
import Paulistao2027Simulator from "./pages/Paulistao2027Simulator";
import CopaFeminina2027Simulator from "./pages/CopaFeminina2027Simulator";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/copa-libertadores" element={<CopaLibertadoresSimulator />} />
        <Route path="/copa-libertadores-2027" element={<CopaLibertadores2027Simulator />} />
        <Route path="/copa-sul-americana" element={<CopaSulAmericanaSimulator />} />
        <Route path="/copa-do-brasil" element={<CopaDoBrasilSimulator />} />
        <Route path="/brasileirao" element={<BrasileiraoSimulator />} />
        <Route path="/clausura" element={<ClausuraSimulator />} />
        <Route path="/champions-league" element={<ChampionsLeagueSimulator />} />
        <Route path="/premier-league" element={<PremierLeagueSimulator />} />
        <Route path="/europa-league" element={<EuropaLeagueSimulator />} />
        <Route path="/copa-do-mundo-2026" element={<WorldCup2026Simulator />} />
        <Route path="/copa-do-mundo-feminina-2027" element={<CopaFeminina2027Simulator />} />
        <Route path="/gauchao-2027" element={<Gauchao2027Simulator />} />
        <Route path="/paulistao-2027" element={<Paulistao2027Simulator />} />
      </Routes>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
}
