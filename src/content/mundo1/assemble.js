const fs = require('fs');
const path = require('path');

const dir = __dirname;

const journeyFiles = [
  'jornada_1_1.json',
  'jornada_1_2.json',
  'jornada_1_3.json',
  'jornada_1_4.json',
  'jornada_1_5.json',
];

const journeys = journeyFiles.map(f =>
  JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
);

const totalEpisodes = journeys.reduce((sum, j) => sum + j.episodes.length, 0);
const totalPhases = journeys.reduce(
  (sum, j) => sum + j.episodes.reduce((s, e) => s + e.total_phases, 0),
  0
);

const dataset = {
  world_id: 1,
  world_name: "Reino das Primeiras Somas",
  grade: 1,
  theme: "fantasy_kingdom",
  description: "Mundo 1 — 1º ano do Ensino Fundamental. Contagem, operações iniciais, padrões, geometria básica, medidas e probabilidade introdutória.",
  total_journeys: journeys.length,
  total_episodes: totalEpisodes,
  total_phases: totalPhases,
  bncc_skills_covered: [
    "EF01MA01","EF01MA02","EF01MA03","EF01MA05","EF01MA06",
    "EF01MA07","EF01MA08","EF01MA09","EF01MA10","EF01MA11",
    "EF01MA12","EF01MA13","EF01MA15","EF01MA16","EF01MA17",
    "EF01MA18","EF01MA20","EF01MA21","EF01MA22"
  ],
  journeys,
};

const output = path.join(dir, '..', 'MUNDO_1_DATASET.json');
fs.writeFileSync(output, JSON.stringify(dataset, null, 2), 'utf8');
console.log(`✅ MUNDO_1_DATASET.json gerado com sucesso!`);
console.log(`   Jornadas: ${journeys.length}`);
console.log(`   Episódios: ${totalEpisodes}`);
console.log(`   Fases/Questões: ${totalPhases}`);
