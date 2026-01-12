"use client";

import { useState } from "react";
import { BILLS, VOTES, COMMENTS } from "@/data/mockData";
import { KPIGrid } from "@/components/dashboard/KPIGrid";
import { AgeChart, RegionChart, DemographicsPieChart } from "@/components/dashboard/DashboardCharts";
import { CommentsFeed } from "@/components/dashboard/CommentsFeed";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  const [selectedBillId, setSelectedBillId] = useState(BILLS[0].id);

  const selectedBill = BILLS.find((b) => b.id === selectedBillId) || BILLS[0];
  const filteredVotes = VOTES.filter((v) => v.billId === selectedBillId);
  const filteredComments = COMMENTS.filter((c) => c.billId === selectedBillId);

  // If no votes for this bill in mock, falling back to all votes for demo visual density?
  // The mock generator uses modulo 5, so there should be votes for all 5 bills.
  // Comments might be sparse (10 total), so some bills might have 0.
  // I will leave it as is, realistic.

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Tablero de Control
          </h2>
          <p className="text-sm text-slate-500">
            Análisis de impacto social y métricas de rendimiento legislativo.
          </p>
        </div>
        <div className="w-full md:w-[400px]">
          <Select
            value={selectedBillId}
            onValueChange={setSelectedBillId}
          >
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar Proyecto" />
            </SelectTrigger>
            <SelectContent>
              {BILLS.map((bill) => (
                <SelectItem key={bill.id} value={bill.id}>
                  {bill.shortTitle}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Separator />

      <div className="space-y-6">
        {/* Row 1: KPIs */}
        <KPIGrid bill={selectedBill} />

        {/* Row 2: Main Charts */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <AgeChart votes={filteredVotes} />
          <RegionChart votes={filteredVotes} />
          <DemographicsPieChart votes={filteredVotes} />
        </div>

        {/* Row 3: Comments */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <CommentsFeed comments={filteredComments} />
        </div>
      </div>
    </div>
  );
}
