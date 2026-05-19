"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useAuth,
} from "@clerk/nextjs";
import { Menu, X, Home, Grid3X3, Phone, Heart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/listings", label: "Listings", icon: Grid3X3 },
  { href: "/contact", label: "Contact", icon: Phone },
];

export function Navbar() {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-velora-border bg-velora-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Logo size="md" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium text-velora-secondary transition-colors hover:bg-velora-bg hover:text-velora-primary",
                pathname === href && "bg-velora-bg text-velora-primary"
              )}
            >
              {label}
            </Link>
          ))}
          {isSignedIn && (
            <Link
              href="/favorites"
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-velora-secondary transition-colors hover:bg-velora-bg hover:text-velora-primary",
                pathname === "/favorites" && "bg-velora-bg text-velora-primary"
              )}
            >
              <Heart size={16} />
              Favorites
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {!isSignedIn ? (
            <>
              <SignInButton mode="modal">
                <button className="rounded-md px-3 py-2 text-sm font-medium text-velora-secondary transition-colors hover:text-velora-primary">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="rounded-md bg-velora-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90">
                  Sign Up
                </button>
              </SignUpButton>
            </>
          ) : (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-8 w-8",
                },
              }}
            />
          )}
        </div>

        <button
          className="rounded-md p-2 text-velora-primary md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-velora-border bg-velora-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-velora-secondary transition-colors hover:bg-velora-bg hover:text-velora-primary",
                  pathname === href && "bg-velora-bg text-velora-primary"
                )}
              >
                {label}
              </Link>
            ))}
            {isSignedIn && (
              <Link
                href="/favorites"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-velora-secondary transition-colors hover:bg-velora-bg hover:text-velora-primary",
                  pathname === "/favorites" && "bg-velora-bg text-velora-primary"
                )}
              >
                <Heart size={16} />
                Favorites
              </Link>
            )}
            <div className="mt-2 flex flex-col gap-2 border-t border-velora-border pt-3">
              {!isSignedIn ? (
                <>
                  <SignInButton mode="modal">
                    <button className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-velora-secondary hover:bg-velora-bg hover:text-velora-primary">
                      Sign In
                    </button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <button className="w-full rounded-md bg-velora-primary px-4 py-2 text-sm font-medium text-white hover:bg-velora-primary/90">
                      Sign Up
                    </button>
                  </SignUpButton>
                </>
              ) : (
                <UserButton />
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
