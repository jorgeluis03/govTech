"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bot, Lock, User as UserIcon, AlertCircle, IdCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [dni, setDni] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Mock credentials check
    // In a real app, this would be an API call
    setTimeout(() => {
      if (dni === "10000000" && password === "password123") {
        router.push("/dashboard");
      } else {
        setError("Credenciales inválidas. Intente con DNI: 10000000 y Contraseña: password123");
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="w-full max-w-md px-4">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900">
            <Bot className="h-6 w-6 text-green-400" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Auditoría Ciudadana PRO
          </h1>
          <p className="text-sm text-slate-500">
            Plataforma de Inteligencia Legislativa
          </p>
        </div>

        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl">Iniciar Sesión</CardTitle>
            <CardDescription>
              Acceso exclusivo para Congresistas y Asesores
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="grid gap-4">
              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                  <AlertCircle className="h-4 w-4" />
                  <p>{error}</p>
                </div>
              )}
              <div className="grid gap-2">
                <div className="relative">
                  <IdCard className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input 
                    id="dni" 
                    placeholder="DNI (8 dígitos)" 
                    className="pl-9" 
                    type="text" 
                    inputMode="numeric"
                    maxLength={8}
                    required 
                    value={dni}
                    onChange={(e) => {
                       const val = e.target.value.replace(/\D/g, ''); // Only numbers
                       setDni(val);
                    }}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Contraseña" 
                    className="pl-9" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-slate-900 hover:bg-slate-800" disabled={isLoading}>
                {isLoading ? "Validando identidad..." : "Ingresar al Despacho"}
              </Button>
            </CardFooter>
          </form>
        </Card>
        <p className="mt-4 text-center text-xs text-slate-500">
          Acceso seguro protegido por RENIEC ID System.
        </p>
      </div>
    </div>
  );
}
