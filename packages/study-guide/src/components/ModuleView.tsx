import { useState } from 'react';
import type { Module } from '../data/modules';
import { SectionCard } from './SectionCard';
import { QuizView } from './QuizView';

interface Props {
  module: Module;
  isChecked: (id: string) => boolean;
  onToggle: (id: string) => void;
}

type Tab = 'study' | 'quiz';

export function ModuleView({ module, isChecked, onToggle }: Props) {
  const [tab, setTab] = useState<Tab>('study');

  return (
    <div className="main">
      <div className="module-header">
        <span
          className="domain-tag"
          style={{ background: `${module.color}20`, color: module.color }}
        >
          {module.domain} &middot; {module.weight}% del examen
        </span>
        <h2>
          {module.icon} Modulo {module.number}: {module.title}
        </h2>
      </div>

      <div className="tabs">
        <button
          className={`tab-btn ${tab === 'study' ? 'active' : ''}`}
          onClick={() => setTab('study')}
          style={tab === 'study' ? { borderBottomColor: module.color } : undefined}
        >
          Contenido ({module.sections.length} secciones)
        </button>
        <button
          className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`}
          onClick={() => setTab('quiz')}
          style={tab === 'quiz' ? { borderBottomColor: module.color } : undefined}
        >
          Quiz ({module.quiz.length} preguntas)
        </button>
      </div>

      {tab === 'study' ? (
        module.sections.map(section => (
          <SectionCard
            key={section.id}
            section={section}
            isChecked={isChecked}
            onToggle={onToggle}
            moduleColor={module.color}
          />
        ))
      ) : (
        <QuizView questions={module.quiz} moduleColor={module.color} />
      )}
    </div>
  );
}
