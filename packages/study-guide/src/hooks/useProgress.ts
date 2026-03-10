import { useState, useCallback, useEffect } from 'react';
import { modules } from '../data/modules';

const STORAGE_KEY = 'claude-cert-progress';

type ProgressMap = Record<string, boolean>;

// Build lookup map for syncing to study-plan.md
const itemLookup = new Map<string, { text: string; type: string }>();
for (const mod of modules) {
  for (const section of mod.sections) {
    for (const item of section.items) {
      itemLookup.set(item.id, { text: item.text, type: item.type });
    }
  }
}

function load(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function save(data: ProgressMap) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function syncToFile(id: string, checked: boolean) {
  const item = itemLookup.get(id);
  if (!item) return;

  fetch('/api/sync-progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: [{ id, text: item.text, type: item.type, checked }],
    }),
  }).catch(() => { /* dev-only, silent */ });
}

export function useProgress() {
  const [checked, setChecked] = useState<ProgressMap>(load);

  useEffect(() => { save(checked); }, [checked]);

  const toggle = useCallback((id: string) => {
    setChecked(prev => {
      const next = { ...prev, [id]: !prev[id] };
      syncToFile(id, next[id]);
      return next;
    });
  }, []);

  const isChecked = useCallback((id: string) => !!checked[id], [checked]);

  const countChecked = useCallback((ids: string[]) =>
    ids.filter(id => !!checked[id]).length
  , [checked]);

  const resetAll = useCallback(() => setChecked({}), []);

  return { isChecked, toggle, countChecked, resetAll };
}
