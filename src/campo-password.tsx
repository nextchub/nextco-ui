"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

// Campo password con l'occhio per mostrarla o nasconderla
export function CampoPassword({ className = "", ...props }: Omit<ComponentProps<"input">, "type">) {
  const [visibile, setVisibile] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={visibile ? "text" : "password"} className={`pr-9 ${className}`} />
      <Button
        type="button" variant="ghost" size="icon-xs" onClick={() => setVisibile(!visibile)}
        aria-label={visibile ? "Nascondi password" : "Mostra password"} aria-pressed={visibile}
        className="absolute inset-y-0 right-1 my-auto text-muted-foreground"
      >
        {visibile ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  );
}
