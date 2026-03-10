import { useState, useCallback } from 'react';
import type { QuizQuestion } from '../data/modules';

interface Props {
  questions: QuizQuestion[];
  moduleColor: string;
}

interface QuizState {
  currentIndex: number;
  selected: number | null;
  revealed: boolean;
  answers: Record<string, { selected: number; correct: boolean }>;
  finished: boolean;
}

export function QuizView({ questions, moduleColor }: Props) {
  const [state, setState] = useState<QuizState>({
    currentIndex: 0,
    selected: null,
    revealed: false,
    answers: {},
    finished: false,
  });

  const q = questions[state.currentIndex];

  const select = useCallback((idx: number) => {
    if (state.revealed) return;
    setState(s => ({ ...s, selected: idx }));
  }, [state.revealed]);

  const reveal = useCallback(() => {
    if (state.selected === null || !q) return;
    const correct = state.selected === q.correctIndex;
    setState(s => ({
      ...s,
      revealed: true,
      answers: { ...s.answers, [q.id]: { selected: s.selected!, correct } },
    }));
  }, [state.selected, q]);

  const next = useCallback(() => {
    if (state.currentIndex >= questions.length - 1) {
      setState(s => ({ ...s, finished: true }));
    } else {
      setState(s => ({
        ...s,
        currentIndex: s.currentIndex + 1,
        selected: null,
        revealed: false,
      }));
    }
  }, [state.currentIndex, questions.length]);

  const restart = useCallback(() => {
    setState({
      currentIndex: 0,
      selected: null,
      revealed: false,
      answers: {},
      finished: false,
    });
  }, []);

  if (questions.length === 0) {
    return (
      <div className="quiz-container">
        <div className="quiz-card">
          <p style={{ color: 'var(--text-dim)', textAlign: 'center', padding: 20 }}>
            No hay preguntas de quiz para este modulo todavia.
          </p>
        </div>
      </div>
    );
  }

  if (state.finished) {
    const correctCount = Object.values(state.answers).filter(a => a.correct).length;
    const total = questions.length;
    const pct = Math.round((correctCount / total) * 100);
    const passed = pct >= 72;

    return (
      <div className="quiz-container">
        <div className="quiz-score">
          <div className="score-value" style={{ color: passed ? 'var(--green)' : 'var(--red)' }}>
            {pct}%
          </div>
          <div className="score-label">
            {correctCount} de {total} correctas
            {passed ? ' — Aprobado!' : ' — Necesitas repasar'}
          </div>
        </div>

        {questions.map((question, i) => {
          const answer = state.answers[question.id];
          return (
            <div key={question.id} className="quiz-card">
              <div className="quiz-number">Pregunta {i + 1}</div>
              <div className="quiz-question">{question.question}</div>
              <div className="quiz-options">
                {question.options.map((opt, oi) => {
                  let cls = 'quiz-option disabled';
                  if (oi === question.correctIndex) cls += ' correct';
                  else if (answer && oi === answer.selected && !answer.correct) cls += ' incorrect';
                  return <div key={oi} className={cls}>{opt}</div>;
                })}
              </div>
              <div className={`quiz-explanation ${answer && !answer.correct ? 'wrong' : ''}`}>
                {question.explanation}
              </div>
            </div>
          );
        })}

        <div className="quiz-actions">
          <button className="btn btn-primary" onClick={restart}>Reintentar Quiz</button>
        </div>
      </div>
    );
  }

  if (!q) return null;

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <div className="quiz-number">
          Pregunta {state.currentIndex + 1} de {questions.length}
        </div>
        <div className="quiz-question">{q.question}</div>

        <div className="quiz-options">
          {q.options.map((opt, i) => {
            let cls = 'quiz-option';
            if (state.revealed) {
              cls += ' disabled';
              if (i === q.correctIndex) cls += ' correct';
              else if (i === state.selected && i !== q.correctIndex) cls += ' incorrect';
            } else if (i === state.selected) {
              cls += ' selected';
            }
            return (
              <button key={i} className={cls} onClick={() => select(i)}>
                {opt}
              </button>
            );
          })}
        </div>

        {state.revealed && (
          <div className={`quiz-explanation ${state.selected !== q.correctIndex ? 'wrong' : ''}`}>
            {q.explanation}
          </div>
        )}

        <div className="quiz-actions">
          {!state.revealed ? (
            <button
              className="btn btn-primary"
              disabled={state.selected === null}
              onClick={reveal}
              style={state.selected === null ? { opacity: 0.5, cursor: 'default' } : undefined}
            >
              Verificar Respuesta
            </button>
          ) : (
            <button className="btn btn-primary" onClick={next}>
              {state.currentIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
            </button>
          )}
        </div>
      </div>

      {/* Mini progress dots */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 16 }}>
        {questions.map((_, i) => {
          const answer = state.answers[questions[i].id];
          let bg = 'var(--border)';
          if (answer) bg = answer.correct ? 'var(--green)' : 'var(--red)';
          else if (i === state.currentIndex) bg = moduleColor;
          return (
            <div
              key={i}
              style={{
                width: 8, height: 8, borderRadius: '50%',
                background: bg, transition: 'background 0.2s',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
