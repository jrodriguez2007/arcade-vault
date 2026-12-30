"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSession } from "@/components/session-provider";

type NavLink = {
  href: string;
  label: string;
  isActive: (path: string) => boolean;
};

const LINKS: NavLink[] = [
  {
    href: "/",
    label: "Inicio",
    isActive: (path) => path === "/",
  },
  {
    href: "/games",
    label: "Biblioteca",
    isActive: (path) => path === "/games" || path.startsWith("/games/"),
  },
  {
    href: "/hall-of-fame",
    label: "Salón de la Fama",
    isActive: (path) => path === "/hall-of-fame",
  },
];

type LinkListProps = { links: NavLink[]; onSelect?: () => void };

function LinkList({ links, onSelect, pathname }: LinkListProps & { pathname: string | null }) {
  return links.map(({ href, label, isActive }) => {
    const active = pathname !== null && isActive(pathname);
    return (
      <Link
        key={href}
        href={href}
        className={active ? "active" : undefined}
        aria-current={pathname === href ? "page" : active ? "true" : undefined}
        onClick={onSelect}
      >
        {label}
      </Link>
    );
  });
}

function CurrentLinkList(props: LinkListProps) {
  return <LinkList {...props} pathname={usePathname()} />;
}

/** En rutas dinámicas la URL puede no conocerse al prerenderizar: de ahí el Suspense. */
function NavLinks(props: LinkListProps) {
  return (
    <Suspense fallback={<LinkList {...props} pathname={null} />}>
      <CurrentLinkList {...props} />
    </Suspense>
  );
}

export function Nav() {
  const { user, signOut } = useSession();
  const [open, setOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const dismiss = useCallback(() => {
    setOpen(false);
    hamburgerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    // El panel aún está entrando desde fuera de la pantalla: sin preventScroll, la página saltaría.
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, dismiss]);

  const accountLink: NavLink = {
    href: "/access",
    label: user ? "Cuenta" : "Iniciar Sesión",
    isActive: (path) => path === "/access",
  };

  return (
    <>
      <nav className="av-nav" aria-label="Principal">
        <Link href="/" className="logo">
          <div className="logo-mark" />
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>
        <div className="links">
          <NavLinks links={LINKS} />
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
          <Link href="/access" className="btn auth-btn">
            Iniciar Sesión
          </Link>
        )}
        <button
          ref={hamburgerRef}
          type="button"
          className="btn ghost hamburger"
          aria-label="Menú"
          aria-expanded={open}
          aria-controls="av-mobile-panel"
          onClick={() => setOpen(true)}
        >
          ≡
        </button>
      </nav>

      <div className={"av-mobile-backdrop" + (open ? " open" : "")} onClick={dismiss} />
      <aside
        ref={panelRef}
        id="av-mobile-panel"
        className={"av-mobile-panel" + (open ? " open" : "")}
        aria-label="Menú"
        inert={!open}
      >
        <div className="pixel neon-cyan" style={{ fontSize: 11, marginBottom: 16 }}>
          MENÚ
        </div>
        <NavLinks links={[...LINKS, accountLink]} onSelect={() => setOpen(false)} />
        <div style={{ flex: 1 }} />
        <div
          className="pixel"
          style={{ fontSize: 9, color: "var(--ink-faint)", letterSpacing: "0.16em" }}
        >
          CRÉDITOS · 03
        </div>
      </aside>
    </>
  );
}
