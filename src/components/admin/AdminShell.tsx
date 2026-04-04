import type { PropsWithChildren } from 'react';
import { useEffect, useState } from 'react';
import { Building2, ChevronLeft, ChevronRight, KeyRound, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import { LogoMark } from '@/components/ui/LogoMark';
import { ROUTES } from '@/constants/routes';
import { adminContent } from '@/content/adminContent';
import { classNames } from '@/lib/classNames';

type AdminShellProps = PropsWithChildren;

const SIDEBAR_STATE_STORAGE_KEY = 'docqee-admin-sidebar-collapsed';

const navigationIcons = {
  [ROUTES.adminCredentials]: KeyRound,
  [ROUTES.adminUniversities]: Building2,
} as const;

function isNavigationItemActive(targetPath: string, pathname: string) {
  if (targetPath === ROUTES.adminUniversities) {
    return pathname.startsWith(ROUTES.adminUniversities);
  }

  return pathname.startsWith(targetPath);
}

function getStoredSidebarState() {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    return window.localStorage.getItem(SIDEBAR_STATE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function AdminShell({ children }: AdminShellProps) {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(getStoredSidebarState);
  const adminInitials = `${adminContent.shell.adminUser.firstName.charAt(0)}${adminContent.shell.adminUser.lastName.charAt(0)}`.toUpperCase();
  const adminFullName = `${adminContent.shell.adminUser.firstName} ${adminContent.shell.adminUser.lastName}`;
  const sidebarToggleLabel = isSidebarCollapsed ? 'Abrir menu lateral' : 'Cerrar menu lateral';

  useEffect(() => {
    try {
      window.localStorage.setItem(SIDEBAR_STATE_STORAGE_KEY, String(isSidebarCollapsed));
    } catch {
      // Ignore storage write failures and keep the UI interactive.
    }
  }, [isSidebarCollapsed]);

  return (
    <div className="relative h-screen overflow-hidden bg-surface">
      <div
        aria-hidden="true"
        className="absolute left-[-8%] top-[-4%] h-[18rem] w-[18rem] rounded-full bg-primary-soft/12 blur-[130px] sm:h-[24rem] sm:w-[24rem]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-10%] top-[8%] h-[18rem] w-[18rem] rounded-full bg-glow/25 blur-[130px] sm:h-[24rem] sm:w-[24rem]"
      />
      <a className="skip-link" href="#admin-main-content">
        Saltar al contenido principal
      </a>
      <div className="relative z-10 mx-auto flex h-full max-w-[98rem] flex-col px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-h-0 flex-1 flex-col gap-4">
          <header className="rounded-[1.5rem] bg-white/88 px-4 py-2.5 shadow-ambient backdrop-blur-sm sm:px-5 sm:py-3 lg:px-6">
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <Link
                  aria-label="Volver al inicio"
                  className="shrink-0"
                  to={ROUTES.home}
                >
                  <LogoMark size="sm" />
                </Link>
                <p className="min-w-0 text-[0.64rem] font-extrabold uppercase tracking-[0.2em] text-primary sm:text-[0.7rem] sm:tracking-[0.24em]">
                  {adminContent.shell.title}
                </p>
              </div>
              <div className="inline-flex max-w-full items-center gap-2.5 self-start sm:self-center">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-[0.72rem] font-extrabold uppercase tracking-[0.12em] text-white sm:h-9 sm:w-9 sm:text-xs">
                  {adminInitials}
                </span>
                <p className="truncate text-xs font-semibold text-ink sm:text-sm">
                  {adminFullName}
                </p>
              </div>
            </div>
          </header>
          <div className="flex min-h-0 flex-1 flex-col gap-6 lg:flex-row lg:items-stretch">
            <aside
              className={classNames(
                'min-h-0 w-full overflow-hidden transition-[max-height,opacity,width] duration-300 ease-out lg:shrink-0',
                isSidebarCollapsed
                  ? 'max-h-[4.75rem] opacity-100 lg:max-h-none lg:w-[5.5rem]'
                  : 'max-h-[32rem] opacity-100 lg:max-h-none lg:w-[18rem]',
              )}
              id="admin-sidebar"
            >
              <div
                className={classNames(
                  'flex h-full flex-col rounded-[2rem] bg-surface-card shadow-ambient transition-[padding] duration-300 lg:h-full',
                  isSidebarCollapsed ? 'p-4 lg:p-3.5' : 'p-5 sm:p-6',
                )}
              >
                <div
                  className={classNames(
                    'relative flex items-center justify-center transition-all duration-200',
                  )}
                >
                  <span
                    className={classNames(
                      'text-center text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink-muted transition-[max-width,opacity] duration-200',
                      isSidebarCollapsed ? 'max-w-0 opacity-0' : 'max-w-[9rem] opacity-100',
                    )}
                  >
                    MENÚ
                  </span>
                  <button
                    aria-controls="admin-sidebar-navigation"
                    aria-expanded={!isSidebarCollapsed}
                    aria-label={sidebarToggleLabel}
                    className={classNames(
                      'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-ink-muted transition-colors duration-200 hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/12',
                      isSidebarCollapsed ? 'absolute left-1/2 -translate-x-1/2' : 'absolute right-0',
                    )}
                    title={sidebarToggleLabel}
                    type="button"
                    onClick={() => setIsSidebarCollapsed((currentValue) => !currentValue)}
                  >
                    {isSidebarCollapsed ? (
                      <ChevronRight aria-hidden="true" className="h-4.5 w-4.5" />
                    ) : (
                      <ChevronLeft aria-hidden="true" className="h-4.5 w-4.5" />
                    )}
                  </button>
                </div>
                <nav
                  aria-label="Navegacion administrativa"
                  className={classNames(
                    'space-y-2 transition-all duration-200',
                    isSidebarCollapsed ? 'mt-0 hidden lg:mt-5 lg:block' : 'mt-5',
                  )}
                  id="admin-sidebar-navigation"
                >
                  {adminContent.shell.navigation.map((item) => {
                    const Icon = navigationIcons[item.to];
                    const isActive = isNavigationItemActive(item.to, location.pathname);

                    return (
                      <Link
                        aria-current={isActive ? 'page' : undefined}
                        key={item.to}
                        className={classNames(
                          'flex items-center rounded-2xl text-sm font-semibold transition-all duration-200',
                          isSidebarCollapsed ? 'justify-center px-0 py-3' : 'gap-3 px-4 py-3',
                          isActive
                            ? 'bg-primary text-white shadow-ambient'
                            : 'text-ink-muted hover:bg-surface hover:text-primary',
                        )}
                        title={isSidebarCollapsed ? item.label : undefined}
                        to={item.to}
                      >
                        <Icon aria-hidden="true" className="h-4.5 w-4.5 shrink-0" />
                        <span
                          className={classNames(
                            'truncate transition-[max-width,opacity] duration-200',
                            isSidebarCollapsed ? 'lg:max-w-0 lg:opacity-0' : 'lg:max-w-[12rem] lg:opacity-100',
                          )}
                        >
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
                <div
                  className={classNames(
                    'mt-auto transition-all duration-200',
                    isSidebarCollapsed ? 'hidden pt-0 lg:block lg:pt-6' : 'block pt-6',
                  )}
                >
                  <Link
                    className={classNames(
                      'flex items-center rounded-2xl text-sm font-semibold text-ink-muted transition-all duration-200 hover:bg-surface hover:text-primary',
                      isSidebarCollapsed ? 'justify-center px-0 py-3' : 'gap-3 px-4 py-3',
                    )}
                    title={isSidebarCollapsed ? adminContent.shell.logoutCta.label : undefined}
                    to={ROUTES.login}
                  >
                    <LogOut aria-hidden="true" className="h-4.5 w-4.5 shrink-0" />
                    <span
                      className={classNames(
                        'truncate transition-[max-width,opacity] duration-200',
                        isSidebarCollapsed ? 'lg:max-w-0 lg:opacity-0' : 'lg:max-w-[12rem] lg:opacity-100',
                      )}
                    >
                      {adminContent.shell.logoutCta.label}
                    </span>
                  </Link>
                </div>
              </div>
            </aside>
            <div className="min-h-0 min-w-0 flex-1 transition-[width] duration-300">
              <main
                className="h-full overflow-y-auto pt-1 lg:pt-0"
                id="admin-main-content"
                tabIndex={-1}
              >
                {children}
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
