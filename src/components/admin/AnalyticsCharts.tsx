"use client";

import React from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";

export function AnalyticsCharts() {
  const data = [
    { date: "Mon", queries: 14, downloads: 8 },
    { date: "Tue", queries: 28, downloads: 12 },
    { date: "Wed", queries: 45, downloads: 19 },
    { date: "Thu", queries: 62, downloads: 24 },
    { date: "Fri", queries: 54, downloads: 18 },
    { date: "Sat", queries: 22, downloads: 6 },
    { date: "Sun", queries: 38, downloads: 15 },
  ];

  return (
    <div className="card-vault p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-[var(--border-dim)] pb-3">
        <div>
          <h3 className="type-heading text-xs text-[var(--ivory)]">BUYER ENGAGEMENT METRICS</h3>
          <p className="type-caption text-xs text-[var(--slate)]">7-Day Diligence Queries & Downloads</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-[var(--gold)]">
            <span className="w-2.5 h-2.5 bg-[var(--gold)] rounded-sm inline-block" /> Queries
          </span>
          <span className="flex items-center gap-1.5 text-blue-400">
            <span className="w-2.5 h-2.5 bg-blue-400 rounded-sm inline-block" /> Downloads
          </span>
        </div>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#C9A84C" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#60A5FA" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" stroke="#7A7A75" fontSize={11} tickLine={false} />
            <YAxis stroke="#7A7A75" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#111110",
                borderColor: "rgba(201, 168, 76, 0.3)",
                color: "#F5F4EF",
                fontSize: "12px",
              }}
            />
            <Area type="monotone" dataKey="queries" stroke="#C9A84C" fillOpacity={1} fill="url(#goldGradient)" />
            <Area type="monotone" dataKey="downloads" stroke="#60A5FA" fillOpacity={1} fill="url(#blueGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
