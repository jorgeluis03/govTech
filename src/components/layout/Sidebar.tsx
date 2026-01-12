"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  BarChart2,
  Bot,
  Settings,
  LogOut,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const navItems = [
  {
    title: "Resumen General",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Mis Proyectos",
    href: "/proyectos",
    icon: FileText,
  },
  {
    title: "Análisis de Sentimiento",
    href: "/sentimiento",
    icon: BarChart2,
  },
  {
    title: "Borradores IA",
    href: "/borradores",
    icon: Bot,
  },
  {
    title: "Configuración",
    href: "/configuracion",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-slate-950 text-white">
      <div className="flex h-16 items-center px-6">
        <Bot className="mr-2 h-6 w-6 text-green-400" />
        <span className="text-lg font-bold tracking-tight">Auditoría PRO</span>
      </div>
      <Separator className="bg-slate-800" />
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="flex flex-col space-y-1 px-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-800 hover:text-white",
                pathname === item.href
                  ? "bg-slate-800 text-white"
                  : "text-slate-400"
              )}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
      <Separator className="bg-slate-800" />
      <div className="p-4">
        <div className="flex items-center gap-3 mb-4">
          <Avatar>
            <AvatarImage src="/avatars/01.png" alt="@congresista" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="overflow-hidden">
            <p className="truncate text-sm font-medium text-white">
              Cong. Carlos N.
            </p>
            <p className="truncate text-xs text-slate-400">Lima, Perú</p>
          </div>
        </div>
        <Button variant="destructive" className="w-full justify-start" size="sm">
          <LogOut className="mr-2 h-4 w-4" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}
