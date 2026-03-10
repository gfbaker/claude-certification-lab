import { useState } from 'react';
import type { Section } from '../data/modules';

interface Props {
  section: Section;
  isChecked: (id: string) => boolean;
  onToggle: (id: string) => void;
  moduleColor: string;
}

export function SectionCard({ section, isChecked, onToggle, moduleColor }: Props) {
  const [open, setOpen] = useState(false);

  const done = section.items.filter(i => isChecked(i.id)).length;
  const total = section.items.length;
  const allDone = done === total && total > 0;

  return (
    <div className="section-card" style={allDone ? { borderColor: `${moduleColor}40` } : undefined}>
      <div className="section-header" onClick={() => setOpen(!open)}>
        <span className={`section-chevron ${open ? 'open' : ''}`}>&#9654;</span>
        <span className="section-title">{section.title}</span>
        <span className="section-task">{section.taskStatement}</span>
        <span
          className="section-progress-badge"
          style={allDone ? { color: moduleColor } : undefined}
        >
          {done}/{total}
        </span>
      </div>

      {open && (
        <div className="section-body">
          {section.keyInsight && (
            <div className="key-insight" style={{ borderLeftColor: moduleColor, background: `${moduleColor}12` }}>
              <strong>Concepto clave:</strong> {section.keyInsight}
            </div>
          )}

          {section.items.map(item => {
            const checked = isChecked(item.id);
            return (
              <div key={item.id} className={`study-item ${checked ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(item.id)}
                  style={checked ? { background: moduleColor, borderColor: moduleColor } : undefined}
                />
                <span className={`item-badge ${item.type}`}>{item.type}</span>
                <span className="item-text">{item.text}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
