import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SentimientoPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        Análisis de Sentimiento Detallado
      </h2>
      <Card>
        <CardHeader>
          <CardTitle>Reporte de Impacto Social</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-[400px] items-center justify-center rounded-md border border-dashed bg-slate-50">
            <p className="text-sm text-muted-foreground">
              Módulo avanzado de procesamiento de lenguaje natural en construcción.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
