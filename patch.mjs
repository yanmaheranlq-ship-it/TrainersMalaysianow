import { readFileSync as R, writeFileSync as W } from 'fs';
let bad = 0;
function ed(p, list) {
  let s = R(p, 'utf8').replace(/\r\n/g, '\n');
  for (const [a, b, n = 1] of list) {
    const c = s.split(a).length - 1;
    if (c !== n) { console.log('MISS', p, c, a.slice(0, 60)); bad++; continue; }
    s = s.split(a).join(b);
  }
  return [p, s];
}
const C = 'src/components/';
const out = [];
out.push(ed('src/types.ts', [["  subscribedAt?: string;\n", "  subscribedAt?: string;\n  location?: string;\n  secondaryCategory?: CategoryType;\n"]]));
out.push(ed('src/App.tsx', [
  ["subscription_plan: string | null; subscribed_at: string | null;\n", "subscription_plan: string | null; subscribed_at: string | null;\n  location?: string | null; secondary_category?: string | null;\n"],
  ["  subscribedAt: r.subscribed_at || undefined,\n", "  subscribedAt: r.subscribed_at || undefined,\n  location: r.location || undefined,\n  secondaryCategory: (r.secondary_category as CategoryType) || undefined,\n"],
  ["  subscribed_at: t.subscribedAt || null,\n", "  subscribed_at: t.subscribedAt || null,\n  location: t.location || null,\n  secondary_category: t.secondaryCategory || null,\n"],
  ["category: enrichCategory(t.title, t.skills, t.category)", "category: t.subscriptionPlan === 'Import Trainerpreneur' ? t.category : enrichCategory(t.title, t.skills, t.category)", 2],
  ["selectedCategory === 'all' || t.category === selectedCategory;", "selectedCategory === 'all' || t.category === selectedCategory || t.secondaryCategory === selectedCategory;"],
  ["trainers.filter((t) => t.category === cat).length", "trainers.filter((t) => t.category === cat || t.secondaryCategory === cat).length"],
  ["matchSkills || matchCerts);", "matchSkills || matchCerts || (t.trainingTopics || []).some((x) => x.toLowerCase().includes(searchLower)) || (t.location || '').toLowerCase().includes(searchLower));"]
]));
out.push(ed(C + 'TrainerBentoGrid.tsx', [
  ["category === 'all' || t.category === category);", "category === 'all' || t.category === category || t.secondaryCategory === category);"],
  ["sortedTrainersForRanking.slice(0, 5)", "sortedTrainersForRanking.filter(t => t.rating > 0).slice(0, 5)"],
  ["{tr.rating.toFixed(2)}", "{tr.rating > 0 ? tr.rating.toFixed(2) : 'Belum ada review'}"],
  ["Experience: <span className=\"font-bold text-white\">{tr.experience}</span>", "{tr.experience && <>Experience: <span className=\"font-bold text-white\">{tr.experience}</span></>}"]
]));
out.push(ed(C + 'TopRankingTrainers.tsx', [
  ["if (localTrainers.length === 0) return;", "const rated = localTrainers.filter((t) => t.rating > 0);\n      if (rated.length === 0) return;"],
  ["Math.random() * localTrainers.length);\n      const targetTrainer = localTrainers[randomIndex]", "Math.random() * rated.length);\n      const targetTrainer = rated[randomIndex]"],
  ["const sortedTrainers = [...localTrainers].sort(", "const sortedTrainers = localTrainers.filter((t) => t.rating > 0).sort("]
]));
out.push(ed(C + 'HRDCorpBadges.tsx', [
  ["  compact?: boolean;\n}", "  compact?: boolean;\n  accreditedOnly?: boolean;\n}"],
  ["  compact = false \n}) => {", "  compact = false,\n  accreditedOnly = false\n}) => {"],
  ["{/* Badge 2 */}\n        <div ", "{/* Badge 2 */}\n        <div style={{ display: accreditedOnly ? 'none' : undefined }} "],
  ["{/* Badge 3 */}\n        <div ", "{/* Badge 3 */}\n        <div style={{ display: accreditedOnly ? 'none' : undefined }} "]
]));
const hide = (k) => `<div style={{ display: ext.${k}.length ? undefined : 'none' }} `;
let d = ed(C + 'TrainerDetailModal.tsx', [
  ["{/* Academic Qualification */}\n                      <div ", "{/* Academic Qualification */}\n                      " + hide('academic')],
  ["{/* Professional Qualification */}\n                      <div ", "{/* Professional Qualification */}\n                      " + hide('professional')],
  ["{/* Years of Career Experience */}\n                      <div ", "{/* Years of Career Experience */}\n                      " + hide('experience')],
  ["{/* Previous Companies */}\n                      <div ", "{/* Previous Companies */}\n                      " + hide('companies')],
  ["{/* Training Topics Conducted */}\n                    <div ", "{/* Training Topics Conducted */}\n                    " + hide('topics')],
  ["<span className=\"font-bold text-zinc-900 text-sm\">{trainer.rating.toFixed(2)}</span>\n                  <span className=\"text-zinc-400 text-xs\">/ 5</span>", "<span className=\"font-bold text-zinc-900 text-sm\">{trainer.rating > 0 ? trainer.rating.toFixed(2) : 'Belum ada review'}</span>\n                  {trainer.rating > 0 && <span className=\"text-zinc-400 text-xs\">/ 5</span>}"],
  ["if (allTrainers && allTrainers.length > 0) {", "if (trainer.rating > 0 && allTrainers && allTrainers.length > 0) {"],
  ["                      <Briefcase size={12} className=\"text-red-500\" />\n                      <span>Experience:", "                      {trainer.experience && <Briefcase size={12} className=\"text-red-500\" />}\n                      <span style={{ display: trainer.experience ? undefined : 'none' }}>Experience:"],
  ["                        {trainer.title}\n                      </p>", "                        {trainer.title}\n                      </p>\n                      {trainer.location && <p className=\"text-xs text-zinc-500 font-semibold mt-1\">Lokasi: {trainer.location}</p>}"],
  ["                <div className=\"w-full pt-4 border-t border-zinc-200 mt-4 text-left\">\n                  <HRDCorpBadges />\n                </div>", "                {(trainer.subscriptionPlan !== 'Import Trainerpreneur' || trainer.certifications.includes('HRD Corp Accredited Trainer')) && (\n                  <div className=\"w-full pt-4 border-t border-zinc-200 mt-4 text-left\">\n                    <HRDCorpBadges accreditedOnly={trainer.subscriptionPlan === 'Import Trainerpreneur'} />\n                  </div>\n                )}"]
]);
const i = d[1].indexOf('export function getTrainerExtendedDetails'), j = d[1].indexOf('interface TrainerDetailModalProps');
if (i < 0 || j < i) { bad++; console.log('MISS details'); }
d[1] = d[1].slice(0, i) + `export function getTrainerExtendedDetails(trainer: Trainer) {
  const professional = trainer.professionalQualification || [];
  return {
    academic: trainer.academicQualification || [],
    professional: professional.length ? professional : trainer.certifications,
    experience: trainer.experience || '',
    companies: trainer.previousCompanies || [],
    topics: trainer.trainingTopics || []
  };
}

` + d[1].slice(j);
out.push(d);
if (bad) console.log('NOT WRITTEN', bad);
else { for (const [p, s] of out) W(p, s); console.log('PATCH OK', out.length); }
