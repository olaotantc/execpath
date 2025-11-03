import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Moon, Sun, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-[1440px]">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3" data-testid="link-home">
            <div className="text-xl font-bold text-primary">ExecPath</div>
          </Link>
          
          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-1">
              <Link href="/dashboard" className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-dashboard">
                Dashboard
              </Link>
              <Link href="/goals" className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-goals">
                Goals
              </Link>
              <Link href="/my-path" className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-mypath">
                My Path
              </Link>
              <Link href="/courses" className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-courses">
                Courses
              </Link>
              <Link href="/calendar" className="text-sm font-medium text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-calendar">
                Calendar
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
          
          {!isLoading && (
            isAuthenticated ? (
              <Button variant="outline" size="default" onClick={handleLogout} data-testid="button-logout">
                <LogOut className="h-4 w-4 mr-2" />
                Log Out
              </Button>
            ) : (
              <>
                <Button variant="outline" size="default" onClick={handleLogin} data-testid="button-login">
                  Log In
                </Button>
                <Button variant="default" size="default" onClick={handleLogin} data-testid="button-signup">
                  Get Started
                </Button>
              </>
            )
          )}
        </div>
      </div>
    </nav>
  );
}
