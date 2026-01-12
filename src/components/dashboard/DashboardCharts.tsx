"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";
import { Vote } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ChartsProps {
  votes: Vote[];
}

export function AgeChart({ votes }: ChartsProps) {
  // Aggregate ages
  const ranges = [
    { name: "18-25", min: 18, max: 25, count: 0 },
    { name: "26-35", min: 26, max: 35, count: 0 },
    { name: "36-45", min: 36, max: 45, count: 0 },
    { name: "46+", min: 46, max: 100, count: 0 },
  ];

  votes.forEach((v) => {
    const age = v.demographics.age;
    const range = ranges.find((r) => age >= r.min && age <= r.max);
    if (range) range.count++;
  });

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Votos por Rango de Edad</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ranges}>
            <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              cursor={{ fill: "transparent" }}
              contentStyle={{ background: "#1e293b", color: "#fff", border: "none" }}
            />
            <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function RegionChart({ votes }: ChartsProps) {
  // Aggregate by region
  const regionMap: Record<string, number> = {};
  votes.forEach((v) => {
    const r = v.demographics.region;
    regionMap[r] = (regionMap[r] || 0) + 1;
  });

  const data = Object.entries(regionMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5); // Top 5

  return (
    <Card className="col-span-2 lg:col-span-1">
      <CardHeader>
        <CardTitle>Top Regiones</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" width={80} fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
               cursor={{ fill: "transparent" }}
               contentStyle={{ background: "#1e293b", color: "#fff", border: "none" }}
            />
            <Bar dataKey="value" fill="#ef4444" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function DemographicsPieChart({ votes }: ChartsProps) {
  const genderMap: Record<string, number> = {};
  votes.forEach((v) => {
    const g = v.demographics.gender;
    genderMap[g] = (genderMap[g] || 0) + 1;
  });

  const data = Object.entries(genderMap).map(([name, value]) => ({ name, value }));
  const COLORS = ["#3b82f6", "#e11d48", "#10b981"];

  return (
    <Card className="col-span-2 lg:col-span-1">
      <CardHeader>
        <CardTitle>Distribución por Género</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
               contentStyle={{ background: "#1e293b", color: "#fff", border: "none" }}
            />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
