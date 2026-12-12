import { afterEach, expect, it, vi } from 'vitest';
import { createSidebarLayout } from './sidebarLayout';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('switches drawers in a single publication without exposing overlapping panes', () => {
  vi.stubGlobal('window', { innerWidth: 1280 });
  const storage = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  const layout = createSidebarLayout({ captureConversationAnchor: vi.fn() });
  const updates: boolean[][] = [];
  layout.subscribe(({ mobileOpen, detailsOpen }) => updates.push([mobileOpen, detailsOpen]));
  try {
    layout.toggleMobile();
    layout.updateDetailsOpen(true);
    layout.updateDetailsOpen(true);
    layout.setMobileOpen(true);
    layout.setMobileOpen(false);
    expect(updates).toEqual([
      [true, false],
      [false, true],
      [true, false],
      [false, false],
    ]);
    expect(storage.get('televecha:details-open')).toBe('true');
  } finally {
    layout.dispose();
  }
});
