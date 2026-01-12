"use client";

import { useState } from "react";
import { DRAFTS } from "@/data/mockData";
import { Draft } from "@/types";
import { DraftPreviewModal } from "@/components/drafts/DraftPreviewModal";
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
import { FilePlus, Eye } from "lucide-react";

export default function BorradoresPage() {
  const [selectedDraft, setSelectedDraft] = useState<Draft | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePreview = (draft: Draft) => {
    setSelectedDraft(draft);
    setIsModalOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Finalizado":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "En Revisión":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      default:
        return "bg-purple-100 text-purple-800 hover:bg-purple-100";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Borradores de Ley (IA)
          </h2>
          <p className="text-sm text-slate-500">
            Generación y revisión de textos legislativos asistida por IA.
          </p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <FilePlus className="mr-2 h-4 w-4" />
          Generar Nuevo
        </Button>
      </div>

      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Iniciativa</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Última Modificación</TableHead>
              <TableHead className="w-[100px]">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DRAFTS.map((draft) => (
              <TableRow key={draft.id}>
                <TableCell className="font-medium">{draft.id}</TableCell>
                <TableCell>
                  <span className="font-medium">{draft.title}</span>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusColor(draft.status)}>
                    {draft.status}
                  </Badge>
                </TableCell>
                <TableCell>{draft.lastModified}</TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handlePreview(draft)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Ver
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <DraftPreviewModal
        draft={selectedDraft}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}
