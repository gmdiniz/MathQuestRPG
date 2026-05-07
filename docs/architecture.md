# Arquitetura — MathQuestRPG

## Visão Geral

Aplicativo mobile gamificado de matemática construído com **React Native + Expo**, sem backend. Todo o estado persiste localmente via **AsyncStorage**. Não há autenticação, servidor ou nuvem na v1.

```
┌─────────────────────────────────────────────────┐
│                    App.tsx                       │
│  (hidratação do store + checkDailyReset)         │
└──────────────────────┬──────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────┐
│               Navigation (Stack + Tabs)          │
│  Splash → MainApp (Home/Map/Session/Profile)     │
│              → Result → Settings                │
└──────────────────────┬──────────────────────────┘
                       │
         ┌─────────────┼──────────────┐
         ▼             ▼              ▼
      Screens      Components      Hooks
   (src/screens)  (src/components) (src/hooks)
         │             │              │
         └─────────────┴──────────────┘
                       │
┌──────────────────────▼──────────────────────────┐
│                  Store (Zustand)                 │
│            src/store/index.ts                    │
│   player (persistido) + session (ephemeral)      │
└──────────────────────┬──────────────────────────┘
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
┌─────────────────────┐   ┌─────────────────────┐
│  Game Logic         │   │  Content (JSON)      │
│  src/game/          │   │  src/content/        │
│  index.ts           │   │  MUNDO_1_DATASET.json│
│  missions.ts        │   │  mundo1/jornada_*.json│
│  items.ts           │   │  src/types/content.ts│
│  achievements.ts    │   └─────────────────────┘
└─────────────────────┘
          │
┌─────────▼───────────────────────────────────────┐
│          AsyncStorage (dispositivo local)        │
│   chave: "math-quest-player"                    │
└─────────────────────────────────────────────────┘
```

## Camadas

| Camada | Pasta | Responsabilidade |
|--------|-------|-----------------|
| UI — Telas | `src/screens/` | Layout, interação, leitura do store |
| UI — Componentes | `src/components/` | Componentes reutilizáveis (AnswerCard, MapNode, etc.) |
| Estilos | `*.styles.ts` ao lado de cada tela/componente | StyleSheet.create() separado do JSX |
| Navegação | `src/navigation/index.tsx` | Stack + Tab navigator |
| Estado global | `src/store/index.ts` | Zustand com persist middleware |
| Lógica de jogo | `src/game/` | XP, níveis, missões, conquistas, itens |
| Conteúdo | `src/content/` | Episódios e questões em JSON, indexados por ID |
| Tipos de conteúdo | `src/types/content.ts` | Interfaces Episode, ContentQuestion, World, Journey |
| Hooks | `src/hooks/` | useEpisodeSession, useTimer |
| Tema | `src/theme/index.ts` | Colors, Spacing, Radius, FontSize |
| Textos | `src/locales/pt-BR.ts` | Todos os strings da UI centralizados |

## Padrões Adotados

- **Zustand**: store único dividido em `player` (persistido) e `session` (ephemeral). Actions são funções no próprio store.
- **Persist partializado**: apenas `player` é salvo no AsyncStorage — `session` é sempre reiniciada.
- **Estilos adjacentes**: cada arquivo `.tsx` tem um `.styles.ts` ao lado com os StyleSheet.create() exportados nomeadamente.
- **Tema centralizado**: `src/theme/index.ts` exporta `Colors`, `Spacing`, `Radius`, `FontSize` — nenhum hex hardcoded nos `.styles.ts`.
- **Locales centralizados**: `src/locales/pt-BR.ts` exporta `t` com todos os textos; strings não devem aparecer inline nos componentes.
- **Conteúdo em JSON**: questões são definidas em arquivos JSON por episódio, acessados via `src/content/index.ts`. O motor de sessão não gera questões proceduralmente — consome o JSON.
- **Navegação**: Stack (Splash/Result/Settings) + Bottom Tabs (Home/Map/Session/Profile). Cross-navigator via `navigation.getParent()`.

## Tecnologias

| Lib | Versão | Uso |
|-----|--------|-----|
| React Native | 0.81.5 | Base |
| Expo SDK | ~53 | Build toolchain |
| Zustand | ^5 | Estado global |
| @react-native-async-storage | ^2 | Persistência local |
| React Navigation | ^7 | Stack + Tabs |
| react-native-reanimated | ^3 | Animações (timer, countdown feedback, XP bar) |
| expo-linear-gradient | ~14 | Gradientes de fundo |
| react-native-svg | ^15 | SVGs (HeartLife, MapNode, Mascot) |
| expo-haptics | ~14 | Vibração tátil |
| expo-av | ~15 | Áudio (som habilitável) |
