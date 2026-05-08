'use client';
import Link from 'next/link';
import { useState } from 'react';

const navItems = [
  {
    label: 'Normativa',
    href: '/nom-035/obligaciones-patronales/',
    sub: [
      { label: 'Obligaciones del Patrón', href: '/nom-035/obligaciones-patronales/' },
      { label: 'Guías de Referencia', href: '/nom-035/guias-referencia-oficiales/' },
      { label: 'Inspecciones STPS', href: '/nom-035/inspecciones-stps-protocolo/' },
      { label: 'Multas y Sanciones', href: '/nom-035/multas-sanciones-incumplimiento/' },
      { label: 'Política de Prevención', href: '/nom-035/politica-prevencion-riesgos-modelo/' },
    ],
  },
  {
    label: 'Factores de Riesgo',
    href: '/factores-riesgo/carga-de-trabajo/',
    sub: [
      { label: 'Carga de Trabajo', href: '/factores-riesgo/carga-de-trabajo/' },
      { label: 'Falta de Control', href: '/factores-riesgo/falta-de-control/' },
      { label: 'Jornada y Vida Personal', href: '/factores-riesgo/jornada-y-vida-personal/' },
      { label: 'Liderazgo y Relaciones', href: '/factores-riesgo/liderazgo-y-relaciones/' },
      { label: 'Violencia Laboral', href: '/factores-riesgo/violencia-laboral-protocolos/' },
    ],
  },
  {
    label: 'Entorno Favorable',
    href: '/entorno-favorable/sentido-de-pertenencia/',
    sub: [
      { label: 'Sentido de Pertenencia', href: '/entorno-favorable/sentido-de-pertenencia/' },
      { label: 'Reconocimiento', href: '/entorno-favorable/reconocimiento-al-desempeno/' },
      { label: 'Responsabilidades', href: '/entorno-favorable/definicion-de-responsabilidades/' },
      { label: 'Formación', href: '/entorno-favorable/formacion-y-capacitacion/' },
      { label: 'Comunicación', href: '/entorno-favorable/participacion-y-comunicacion/' },
    ],
  },
  {
    label: 'Salud Mental',
    href: '/salud-mental/estres-laboral-cronico/',
    sub: [
      { label: 'Estrés Crónico', href: '/salud-mental/estres-laboral-cronico/' },
      { label: 'Burnout', href: '/salud-mental/burnout-sindrome-agotamiento/' },
      { label: 'Ansiedad Laboral', href: '/salud-mental/ansiedad-laboral/' },
      { label: 'Retención de Talento', href: '/salud-mental/retencion-talento-bienestar/' },
      { label: 'Eventos Traumáticos', href: '/salud-mental/sujetos-acontecimientos-traumaticos/' },
    ],
  },
  { label: 'Herramientas', href: '/herramientas/', sub: [] },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(null);

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: 'rgba(255,255,255,0.97)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      boxShadow: '0 1px 8px rgba(11,35,30,0.06)',
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0.875rem 2rem',
        minHeight: '68px',
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }} aria-label="EquilibrioWork — Inicio">
          <span style={{
            fontSize: '1.35rem',
            fontWeight: 700,
            color: 'var(--primary)',
            fontFamily: 'var(--font-sans)',
            letterSpacing: '-0.5px',
            lineHeight: 1,
          }}>
            Equilibrio<span style={{ color: 'var(--secondary)' }}>Work</span>
          </span>
          <span style={{
            fontSize: '0.58rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            fontFamily: 'var(--font-ui)',
            fontWeight: 600,
          }}>
            Bienestar · NOM-035 · México
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          {navItems.map((item) => (
            <div
              key={item.label}
              style={{ position: 'relative' }}
              onMouseEnter={() => item.sub.length && setOpenDrop(item.label)}
              onMouseLeave={() => setOpenDrop(null)}
            >
              <Link
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '0.5rem 0.75rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  fontFamily: 'var(--font-ui)',
                  color: item.label === 'Herramientas' ? 'var(--secondary)' : 'var(--primary)',
                  borderRadius: '4px',
                  transition: 'background 0.2s',
                }}
              >
                {item.label}
                {item.sub.length > 0 && <span style={{ fontSize: '0.6rem', opacity: 0.6 }}>▾</span>}
              </Link>

              {/* Dropdown */}
              {item.sub.length > 0 && openDrop === item.label && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderTop: '3px solid var(--accent)',
                  borderRadius: '0 0 8px 8px',
                  boxShadow: 'var(--shadow-md)',
                  minWidth: '220px',
                  zIndex: 100,
                  padding: '0.5rem 0',
                }}>
                  {item.sub.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      style={{
                        display: 'block',
                        padding: '0.6rem 1.25rem',
                        fontSize: '0.82rem',
                        color: 'var(--text-main)',
                        fontFamily: 'var(--font-ui)',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => e.target.style.background = 'var(--bg-soft)'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem',
            flexDirection: 'column',
            gap: '5px',
          }}
          id="hamburger-btn"
        >
          <span style={{ display: 'block', width: '22px', height: '2px', background: 'var(--primary)', borderRadius: '2px' }} />
          <span style={{ display: 'block', width: '22px', height: '2px', background: 'var(--primary)', borderRadius: '2px' }} />
          <span style={{ display: 'block', width: '22px', height: '2px', background: 'var(--primary)', borderRadius: '2px' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'white',
          borderTop: '1px solid var(--border)',
          padding: '1rem 1.5rem 2rem',
        }}>
          {navItems.map((item) => (
            <div key={item.label} style={{ marginBottom: '0.5rem' }}>
              <Link
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block',
                  padding: '0.75rem 0',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  fontFamily: 'var(--font-ui)',
                  color: 'var(--primary)',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {item.label}
              </Link>
              {item.sub.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'block',
                    padding: '0.5rem 0 0.5rem 1rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-ui)',
                  }}
                >
                  → {sub.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          nav[aria-label="Navegación principal"] { display: none; }
          #hamburger-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
