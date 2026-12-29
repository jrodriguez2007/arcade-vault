"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useSession } from "@/components/session-provider";

const LINKS = [
  {
    href: "/",
    label: "Biblioteca",
    isActive: (path: string) => path === "/" || path.startsWith("/juego/"),
  },
  {
    href: "/salon",
    label: "Salón de la Fama",
    isActive: (path: string) => path === "/salon",
  },
];

function NavLinks({ pathname }: { pathname: string | null }) {
  return LINKS.map(({ href, label, isActive }) => {
    const active = pathname !== null && isActive(pathname);
    return (
      <Link
        key={href}
        href={href}
        className={active ? "active" : undefined}
        aria-current={pathname === href ? "page" : active ? "true" : undefined}
      >
        {label}
      </Link>
    );
  });
}

function CurrentNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

export function Nav() {
  const { user, signOut } = useSession();

  return (
    <nav className="av-nav" aria-label="Principal">
      <Link href="/" className="logo">
        <div className="logo-mark" />
        <div className="logo-text neon-cyan">
          ARCADE <span className="neon-magenta">VAULT</span>
        </div>
      </Link>
      <div className="links">
        {/* En rutas dinámicas la URL puede no conocerse al prerenderizar. */}
        <Suspense fallback={<NavLinks pathname={null} />}>
          <CurrentNavLinks />
        </Suspense>
      </div>
      <div className="spacer" />
      <div className="coin-counter">
        <span className="coin" />
        <span>CRÉDITOS · 03</span>
      </div>
      {user ? (
        <button
          type="button"
          className="btn ghost auth-btn"
          aria-label={`${user.name}, cerrar sesión`}
          onClick={signOut}
        >
          {user.name} ▾
        </button>
      ) : (
        <Link href="/acceso" className="btn auth-btn">
          Iniciar Sesión
        </Link>
      )}
    </nav>
  );
}
