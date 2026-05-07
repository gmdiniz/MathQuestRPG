# Contexto de Negócio — MathQuestRPG

## O que é

MathQuestRPG é um aplicativo mobile de matemática gamificado para o público infantojuvenil. O jogador assume o papel de um mago/maga em formação que percorre um mundo de aventuras respondendo questões matemáticas baseadas na matriz curricular BNCC, em episódios temáticos cronometrados.

## Proposta de valor

Tornar a prática de matemática diária divertida por meio de:
- **Narrativa RPG**: mundos temáticos por ano escolar, personagem mago/maga, feedback educacional com mascote animado
- **Conteúdo curricular**: questões 100% alinhadas à BNCC (1º–9º ano), cobrindo todas as habilidades por mundo
- **Progressão visível**: XP, níveis 1–40 com custo crescente, estrelas por episódio, mapa de mundos
- **Recompensa de consistência**: streak diário, missões, conquistas (badges)
- **Urgência controlada**: timer por questão, vidas limitadas, restauração gradual

## Escopo atual (local-first)

- Sem conta de usuário, sem backend, sem nuvem
- Estado persiste localmente no dispositivo (AsyncStorage)
- Single-player apenas
- Mundo 1 implementado (1º ano BNCC): 5 episódios da Jornada 1.1 com questões completas; estrutura completa de todos os mundos/jornadas/episódios mapeada em `MAPA_ESTRUTURAL_BNCC.md`

## Mecânicas de jogo

| Mecânica | Detalhe |
|----------|---------|
| Episódio | 15 questões por episódio (definidas no JSON de conteúdo) |
| Timer | 20s por questão; barra animada no HUD |
| Acerto | +XP calculado por streak: 10 XP (1×) até 30 XP (3×, cap em streak 5+) |
| Erro / timeout | Perde 1 vida; streak reseta |
| Feedback | Após cada resposta, mascote exibe `question.feedback` do JSON por 9s; barra de countdown indica tempo restante |
| Vidas | Máx 3; restaura 1 a cada 20 min |
| Estrelas | 1–3 estrelas por episódio (≥80% de acertos = 2, 100% = 3) |
| Missões | 3 missões diárias; renovam à meia-noite; seleção determinística por data |
| Streak diário | Incrementa ao completar ao menos 1 sessão por dia |
| Badges | Conquistas desbloqueadas por marcos (streak 7 dias, 5 sessões perfeitas, etc.) |
| Itens | 5 itens consumíveis: Pausa (timer), Dica (elimina 2 erradas), Escudo, Poção, Centelha (+20 XP) |
| Starter kit | 1–3 itens aleatórios distribuídos ao iniciar cada episódio |

## Sistema de XP e Níveis

| Aspecto | Valor |
|---------|-------|
| XP base por acerto | 10 XP |
| Multiplicador de streak | 1× (streak 1) a 3× (streak 5+), steps de 0,5 |
| XP máximo por acerto | 30 XP (streak ≥ 5) |
| Custo nível n → n+1 | n × 300 XP |
| Nível máximo | 40 |
| XP para nível 40 | 234 000 XP acumulados |

**Projeção de progressão:**

| Episódios concluídos | XP estimado (avg 20 XP/questão) | Nível aproximado |
|---|---|---|
| 5 | ~1 500 | 3–4 |
| 30 | ~9 000 | 8–9 |
| 100 | ~30 000 | 15 |
| 300 | ~90 000 | 25 |
| 620 | ~186 000 | 40 (máx) |

**Títulos por faixa de nível:**

| Nível | Masculino | Feminino |
|-------|-----------|----------|
| 1–4 | Aprendiz | Aprendiz |
| 5–9 | Iniciado | Iniciada |
| 10–14 | Estudioso | Estudiosa |
| 15–19 | Arcano | Arcana |
| 20–24 | Evocador | Evocadora |
| 25–29 | Conjurador | Conjuradora |
| 30–34 | Encantador | Encantadora |
| 35–39 | Sábio | Sábia |
| 40 | Arquimago | Arquimaga |

## Estrutura de conteúdo (BNCC)

O conteúdo segue a hierarquia:

```
🌍 Mundo (ano escolar BNCC)
  🗺️ Jornada (unidade temática: Números, Álgebra, Geometria…)
    📖 Episódio (objeto do conhecimento específico)
      ❓ Questão (fase, dificuldade, tipo, enunciado, opções, feedback)
```

Tipos de questão suportados: `multiple_choice`, `ordering`, `fill_in`

Cada questão possui `feedback` educacional exibido pelo mascote após a resposta — campo definido diretamente no JSON, sem geração procedural.

## Público-alvo

Crianças e adolescentes (6–15 anos). UX deve ser visual, recompensadora e de sessões curtas (3–5 min). Feedback imediato, mascote animado, progressão clara.

## Roadmap v2 (fora do escopo atual)

- Mundo 2–9 com todos os episódios implementados
- Conta de usuário + sincronização na nuvem
- Sistema de liga/arena PvP assíncrono
- Loja de itens com gems
- Push notifications para streak diário
- Modo professor (turmas, relatórios de progresso BNCC)
- Suporte a múltiplos idiomas (base i18n já preparada via `src/locales/`)
