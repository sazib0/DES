"use client";

import { LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function UserProfile({ expanded }: { expanded: boolean }) {
  const handleLogout = () => {
    // Add logout logic here
    console.log("Logging out...");
  };

  return (
    <div
      className={
        expanded
          ? "mt-auto p-2"
          : "mt-auto flex justify-center py-2"
      }
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size={expanded ? "default" : "icon"}
            className={expanded ? "w-full justify-start" : "justify-center"}
            aria-label="Open Sazib's account menu"
            title={expanded ? undefined : "Sazib"}
          >
            <User className="h-5 w-5 shrink-0" />
            {expanded && <span className="ml-2">Sazib</span>}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="start" alignOffset={11}>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}