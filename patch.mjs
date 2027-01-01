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
  ["category === 'all' || t.category === category);",