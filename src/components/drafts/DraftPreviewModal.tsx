import { Draft } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, Edit, Send, FileText } from "lucide-react";

interface DraftPreviewModalProps {
  draft: Draft | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DraftPreviewModal({
  draft,
  open,
  onOpenChange,
}: DraftPreviewModalProps) {
  if (!draft) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-slate-500" />
            Vista Previa del Documento
          </DialogTitle>
          <DialogDescription>
            Formato oficial basado en el Manual de Técnica Legislativa.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 rounded-md border p-8 bg-white text-slate-900 font-serif">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center font-bold text-xl uppercase tracking-wider border-b-2 border-slate-900 pb-4">
              Proyecto de Ley N° _____ / 2025-CR
            </div>

            <div className="text-center font-bold text-lg uppercase">
              {draft.title}
            </div>

            <div className="mt-8">
              <h3 className="font-bold underline mb-4 uppercase text-sm">Exposición de Motivos</h3>
              <p className="whitespace-pre-wrap text-justify leading-relaxed">
                {draft.content.exposure}
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-bold underline mb-4 uppercase text-sm">Fundamento Legal</h3>
              <p className="whitespace-pre-wrap text-justify leading-relaxed">
                {draft.content.legalBasis}
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-bold underline mb-4 uppercase text-sm">Texto Normativo</h3>
              <div className="border-l-4 border-slate-200 pl-4 py-2 bg-slate-50">
                <p className="whitespace-pre-wrap text-justify font-medium leading-relaxed">
                  {draft.content.text}
                </p>
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="mt-4 gap-2 sm:gap-0">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Descargar PDF
          </Button>
          <Button variant="outline" className="gap-2">
            <Edit className="h-4 w-4" />
            Editar
          </Button>
          <Button className="gap-2 bg-slate-900">
            <Send className="h-4 w-4" />
            Enviar a Mesa de Partes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
