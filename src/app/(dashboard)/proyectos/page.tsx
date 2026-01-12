"use client";

import { BILLS } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ProyectosPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aprobado":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "Rechazado":
        return "bg-red-100 text-red-800 hover:bg-red-100";
      case "En Debate":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100";
      default:
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Mis Proyectos de Ley
          </h2>
          <p className="text-sm text-slate-500">
            Gestión y seguimiento de iniciativas legislativas.
          </p>
        </div>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Nueva Iniciativa
        </Button>
      </div>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Título</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead className="text-right">Votos</TableHead>
              <TableHead className="text-right">Influencia</TableHead>
              <TableHead className="w-[100px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BILLS.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell className="font-medium">{bill.id}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{bill.shortTitle}</span>
                    <span className="text-xs text-muted-foreground truncate max-w-[300px]">
                      {bill.title}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusColor(bill.status)}>
                    {bill.status}
                  </Badge>
                </TableCell>
                <TableCell>{bill.date}</TableCell>
                <TableCell className="text-right">
                  {bill.metrics.totalVotes.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  {bill.metrics.influenceScore}
                </TableCell>
                <TableCell>
                  <Link href="/dashboard">
                    <Button variant="ghost" size="icon">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
