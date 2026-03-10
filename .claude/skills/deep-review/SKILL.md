---
context: fork
allowed-tools: Read, Grep, Glob
argument-hint: "domain number (1-5) to review"
---

# Deep Domain Review

Hacé un análisis profundo del dominio $ARGUMENTS del examen Claude Certified Architect: Foundations.

1. Leé `docs/plans/study-plan.md` para obtener todos los task statements del dominio
2. Para cada task statement, buscá en `docs/study-notes/` si hay notas existentes
3. Buscá en `packages/` si hay código de práctica relacionado
4. Generá un reporte completo:

## Reporte de Dominio $ARGUMENTS

### Cobertura teórica
- Listar cada concepto clave y si tiene notas de estudio

### Cobertura práctica
- Listar cada ejercicio práctico y si tiene código implementado

### Gaps identificados
- Qué conceptos faltan por estudiar
- Qué ejercicios faltan por hacer

### Recomendaciones
- Orden sugerido para cubrir los gaps
- Estimación de tiempo por gap

### Flashcards
- Generar 5 flashcards (pregunta/respuesta) de los conceptos más importantes del dominio
