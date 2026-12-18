function icon(path: string): { svg: string } {
  return {
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`,
  };
}

export const todoTabs = [
  { path: 'todas', title: 'Todas', icon: icon('M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11') },
  { path: 'por-hacer', title: 'Por hacer', icon: icon('M5 3h14v18H5zM9 12h6m-3-3v6') },
  { path: 'pendientes', title: 'Pendientes', icon: icon('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2') },
  { path: 'completadas', title: 'Completadas', icon: icon('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6') },
] as const;
