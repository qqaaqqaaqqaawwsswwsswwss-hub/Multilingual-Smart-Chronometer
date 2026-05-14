import { useState } from "react";
import { useTime, usePreferences } from "@/hooks/use-time";
import { MainClock } from "@/components/MainClock";
import { WorldClock } from "@/components/WorldClock";
import { ScientificTime } from "@/components/ScientificTime";
import { CalendarSystems } from "@/components/CalendarSystems";
import { DevTime } from "@/components/DevTime";
import { AstronomyTime } from "@/components/AstronomyTime";
import { StopwatchTimer } from "@/components/StopwatchTimer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Dashboard() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-screen-2xl items-center px-4">
          <div className="mr-4 flex">
            <a className="mr-6 flex items-center space-x-2" href="/">
              <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Ultimate Clock</span>
            </a>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <nav className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                data-testid="button-theme-toggle"
              >
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto max-w-screen-2xl p-4 md:p-8 flex flex-col gap-12 pb-24">
        <MainClock />
        
        <Tabs defaultValue="world" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-card border h-auto flex-wrap p-1 gap-1">
              <TabsTrigger value="world" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">World Clock</TabsTrigger>
              <TabsTrigger value="scientific" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Scientific</TabsTrigger>
              <TabsTrigger value="calendars" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Calendars</TabsTrigger>
              <TabsTrigger value="dev" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Developer</TabsTrigger>
              <TabsTrigger value="tools" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Stopwatch</TabsTrigger>
              <TabsTrigger value="astronomy" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Astronomy</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="world" className="focus-visible:outline-none">
            <WorldClock />
          </TabsContent>
          <TabsContent value="scientific" className="focus-visible:outline-none">
            <ScientificTime />
          </TabsContent>
          <TabsContent value="calendars" className="focus-visible:outline-none">
            <CalendarSystems />
          </TabsContent>
          <TabsContent value="dev" className="focus-visible:outline-none">
            <DevTime />
          </TabsContent>
          <TabsContent value="tools" className="focus-visible:outline-none">
            <StopwatchTimer />
          </TabsContent>
          <TabsContent value="astronomy" className="focus-visible:outline-none">
            <AstronomyTime />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
