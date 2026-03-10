import { useState, useCallback, useMemo } from 'react';
import { modules } from './data/modules';
import { useProgress } from './hooks/useProgress';
import { Sidebar } from './components/Sidebar';
import { ModuleView } from './components/ModuleView';

function getAllItemIds(moduleId: string): string[] {
  const mod = modules.find(m => m.id === moduleId);
  if (!mod) return [];
  return mod.sections.flatMap(s => s.items.map(i => i.id));
}

function allItemIds(): string[] {
  return modules.flatMap(m => m.sections.flatMap(s => s.items.map(i => i.id)));
}

export default function App() {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const { isChecked, toggle, countChecked } = useProgress();

  const getModuleProgress = useCallback((moduleId: string) => {
    const ids = getAllItemIds(moduleId);
    return { done: countChecked(ids), total: ids.length };
  }, [countChecked]);

  const totalProgress = useMemo(() => {
    const ids = allItemIds();
    return { done: countChecked(ids), total: ids.length };
  }, [countChecked]);

  const activeMod = modules.find(m => m.id === activeModule);

  return (
    <>
      <Sidebar
        activeModule={activeModule}
        onSelect={setActiveModule}
        getModuleProgress={getModuleProgress}
        totalProgress={totalProgress}
      />
      {activeMod ? (
        <ModuleView
          key={activeMod.id}
          module={activeMod}
          isChecked={isChecked}
          onToggle={toggle}
        />
      ) : (
        <div className="main">
          <div className="welcome">
            <h2>Claude Certified Architect</h2>
            <p>Guia interactiva para estudiar los 5 dominios del examen Foundations.</p>
            <p style={{ fontSize: '0.85rem' }}>
              {totalProgress.done} de {totalProgress.total} items completados
              ({totalProgress.total > 0 ? Math.round((totalProgress.done / totalProgress.total) * 100) : 0}%)
            </p>
            <div className="start-hint">
              Selecciona un modulo en la barra lateral para empezar
            </div>
          </div>
        </div>
      )}
    </>
  );
}
