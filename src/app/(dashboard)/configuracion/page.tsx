import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ConfiguracionPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">
        Configuración del Despacho
      </h2>
      <Card>
        <CardHeader>
          <CardTitle>Perfil del Congresista</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Nombre Completo</Label>
            <Input id="name" defaultValue="Carlos N." />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email Institucional</Label>
            <Input id="email" defaultValue="cn@congreso.gob.pe" readOnly />
          </div>
          <Button>Guardar Cambios</Button>
        </CardContent>
      </Card>
    </div>
  );
}
