export type KnowledgeNote = {
  id: string;
  title: string;
  text: string;
  url: string;
  keywords?: string;
};
const stop = new Set(
  "a an the is are was were i me my you your he his she it its of on in to and or for with at this that what how does do can tell about please would which from".split(
    " ",
  ),
);
export function tokens(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9+#]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !stop.has(t));
}
export function summarizeNote(note: KnowledgeNote, question: string) {
  const terms = tokens(question);
  const sentences = note.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [note.text];
  const ranked = sentences
    .map((text, index) => ({
      text: text.trim(),
      index,
      score: tokens(text).filter((t) => terms.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index);
  const selected = ranked
    .slice(0, 3)
    .sort((a, b) => a.index - b.index)
    .map((s) => s.text)
    .join(" ");
  return selected.length > 620
    ? selected.slice(0, 617).replace(/\s+\S*$/, "") + "…"
    : selected;
}
export function isPortfolioQuestion(input: string, previous = ""): boolean {
  return (
    /\b(julian|bartlett|portfolio|projects?|experience|internship|education|degree|skills|contact|resume|hire|interview|taskforge|signaldock|vaultline|bax|starship|queryscope|skyline|fileguard|sentinel|aegis|cloudqueue|atlas|streamvault|careerpilot|devboard|ledgerlens|neural relay|drone fire|stock predictor)\b/i.test(
      input,
    ) ||
    (/\b(it|its|that|this|those|them|his|he)\b/i.test(input) &&
      isPortfolioQuestion(previous))
  );
}
export function unsupportedPersonalQuestion(
  input: string,
  notes: KnowledgeNote[],
) {
  const privateTopics =
    input.match(
      /\b(favorite|favourite|salary|birthday|birthplace|age|married|girlfriend|boyfriend|citizenship|visa|home address)\b/gi,
    ) || [];
  return privateTopics.some(
    (topic) =>
      !notes.some((n) => n.text.toLowerCase().includes(topic.toLowerCase())),
  );
}
export function retrieve(
  input: string,
  notes: KnowledgeNote[],
  previous = "",
): KnowledgeNote[] {
  const query = tokens(input),
    terms = [...new Set(query)];
  if (!terms.length) return [];
  const contextual = /\b(it|its|that|this|those|them|his|he)\b/i.test(input)
    ? tokens(previous)
    : [];
  const ranked = notes
    .map((note) => {
      const title = tokens(note.title + " " + (note.keywords || "")),
        body = tokens(note.text);
      let score = 0;
      for (const term of terms) {
        const frequency = notes.filter((n) =>
          tokens(n.title + " " + n.text + " " + (n.keywords || "")).includes(
            term,
          ),
        ).length;
        const weight = Math.log(1 + notes.length / (1 + frequency));
        if (title.includes(term)) score += 5 * weight;
        if (body.includes(term)) score += weight;
      }
      if (score > 0)
        for (const term of contextual) if (title.includes(term)) score += 2;
      return { note, score };
    })
    .sort((a, b) => b.score - a.score);
  const cutoff = Math.max(1.4, (ranked[0]?.score || 0) * 0.38);
  return ranked
    .filter((r) => r.score >= cutoff)
    .slice(0, 3)
    .map((r) => r.note);
}
