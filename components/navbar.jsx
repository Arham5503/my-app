"use client";

import Link from "next/link";
import { Button, buttonVariants } from "./ui/button";
import { ThemeToggler } from "./ui/theme-toggler";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
function Navbar() {
  const [hasToken, setHasToken] = useState(false);
  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("token");
    setHasToken(false); // <-- update state
    router.push("/");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    setHasToken(!!token);
  }, []);
  return (
    <>
      <header className="flex w-full items-center justify-between p-4">
        <h1 className="text-4xl font-medium">Next JS</h1>
        <nav>
          <ul className={`flex gap-5 [&>Link]:cursor-pointer `}>
            <Link href="/" className={buttonVariants({ variant: "ghost" })}>
              Home
            </Link>
            <Link href="/blog" className={buttonVariants({ variant: "ghost" })}>
              Blog
            </Link>
            <Link
              href="/create"
              className={buttonVariants({ variant: "ghost" })}
            >
              Create Post
            </Link>
          </ul>
        </nav>
        <div className="flex gap-4">
          {hasToken ? (
            <Button
              className={buttonVariants({ variant: "default" })}
              onClick={handleLogout}
            >
              Logout
            </Button>
          ) : (
            <div className="flex gap-4">
              <Link
                className={buttonVariants({ variant: "default" })}
                href="/sign-up"
              >
                Sign Up
              </Link>
              <Link
                className={buttonVariants({ variant: "outline" })}
                href="/login"
              >
                Log In
              </Link>
            </div>
          )}
          <ThemeToggler />
        </div>
      </header>
    </>
  );
}
export default Navbar;
