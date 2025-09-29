import React from "react";
import PortfolioChart from "./PortfolioChart";
const Portfolio = () => {
  return (
    <>
      <h2 className="text-2xl  mb-4">Equity Curve</h2>
      <h2 className="text-xl mb-4">Live since 2023-01-01</h2>
      <PortfolioChart />
    </>
  );
};

export default Portfolio;
