import { modules } from '../data/modules';

interface Props {
  activeModule: string | null;
  onSelect: (id: string) => void;
  getModuleProgress: (moduleId: string) => { done: number; total: number };
  totalProgress: { done: number; total: number };
}

export function Sidebar({ activeModule, onSelect, getModuleProgress, totalProgress }: Props) {
  const pct = totalProgress.total > 0
    ? Math.round((totalProgress.done / totalProgress.total) * 100)
    : 0;

  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h1>Claude Certification</h1>
        <span className="subtitle">Architect: Foundations</span>
      </div>

      <div className="sidebar-progress">
        <div className="progress-label">
          <span>Progreso total</span>
          <span>{totalProgress.done}/{totalProgress.total} ({pct}%)</span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${pct}%`, background: 'var(--accent)' }}
          />
        </div>
      </div>

      <div className="module-list">
        {modules.map(mod => {
          const p = getModuleProgress(mod.id);
          const modPct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0;
          return (
            <button
              key={mod.id}
              className={`module-btn ${activeModule === mod.id ? 'active' : ''}`}
              onClick={() => onSelect(mod.id)}
              style={activeModule === mod.id ? { '--accent-line': mod.color } as React.CSSProperties : undefined}
            >
              {activeModule === mod.id && (
                <style>{`.module-btn.active::before { background: ${mod.color}; }`}</style>
              )}
              <span className="icon">{mod.icon}</span>
              <span className="info">
                <span className="name">M{mod.number}: {mod.title}</span>
                <span className="meta">
                  <span className="weight" style={{ background: `${mod.color}20`, color: mod.color }}>
                    {mod.weight}%
                  </span>
                  <span className="mini-progress">
                    <span className="mini-fill" style={{ width: `${modPct}%`, background: mod.color }} />
                  </span>
                  <span>{p.done}/{p.total}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        Min. score: 720/1000 &middot; Marzo 2026
      </div>
    </nav>
  );
}
