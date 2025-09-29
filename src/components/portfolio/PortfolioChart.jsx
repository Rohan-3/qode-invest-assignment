import React from 'react';
import { navData } from "../../data/navData";
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export function generateEquityAndDrawdown(navData) {
  if (!navData || navData.length === 0) return [];

  const firstNav = navData[0].nav;
  let runningMax = 0;

  return navData.map((item) => {
    const equity = (item.nav / firstNav) * 100;
    runningMax = Math.max(runningMax, equity);
    const drawdown = ((equity - runningMax) / runningMax) * 100;

    return {
      date: item.date,
      nav: item.nav,
      equity: parseFloat(equity.toFixed(2)),
      drawdown: parseFloat(drawdown.toFixed(2)),
    };
  });
}

const PortfolioChart = () => {
  const data = generateEquityAndDrawdown(navData);

  return (
    <div className="w-full h-80 sm:h-96 md:h-[400px] lg:h-[500px] p-4 bg-white rounded-lg shadow-md">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid stroke="#f5f5f5" />
          <XAxis dataKey="date" tick={{ fontSize: 10 }} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="equity" stroke="#00FF00" dot={{ r: 0 }} />
          <Line type="monotone" dataKey="nav" stroke="#0000FF" dot={{ r: 0 }} />
          <Area type="monotone" dataKey="drawdown" fill="#FFA500" stroke="#FF0000" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PortfolioChart;
  