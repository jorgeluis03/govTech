import { Bill } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ThumbsUp, ThumbsDown, Activity } from "lucide-react";

interface KPIGridProps {
  bill: Bill;
}

export function KPIGrid({ bill }: KPIGridProps) {
  const { totalVotes, approvalRate, disapprovalRate, influenceScore } = bill.metrics;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total de Votos</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalVotes.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">Ciudadanos verificados</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Aprobación</CardTitle>
          <ThumbsUp className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{approvalRate}%</div>
          <p className="text-xs text-muted-foreground">+2% vs semana pasada</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Desaprobación</CardTitle>
          <ThumbsDown className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-600">{disapprovalRate}%</div>
          <p className="text-xs text-muted-foreground">-1% vs semana pasada</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Influencia Social</CardTitle>
          <Activity className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-600">{influenceScore}/100</div>
          <p className="text-xs text-muted-foreground">Impacto mediático alto</p>
        </CardContent>
      </Card>
    </div>
  );
}
