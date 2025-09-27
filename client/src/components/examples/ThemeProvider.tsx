import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeProvider, useTheme } from '../ThemeProvider';
import { Moon, Sun } from "lucide-react";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      data-testid="button-theme-toggle"
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </Button>
  );
}

function ThemeExample() {
  return (
    <div className="p-8 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Theme Toggle Example</h2>
        <ThemeToggle />
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Dark/Light Mode</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This example demonstrates the theme toggle functionality.
            Click the button above to switch between light and dark modes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ThemeProviderExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <ThemeExample />
    </ThemeProvider>
  );
}