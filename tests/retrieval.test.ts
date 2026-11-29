import test from "node:test";
import assert from "node:assert/strict";
import {
  retrieve,
  isPortfolioQuestion,
  unsupportedPersonalQuestion,
  summarizeNote,
  type KnowledgeNote,
} from "../src/lib/retrieval.ts";
const notes: KnowledgeNote[] = [
  {
    id: "queue",
    title: "TaskForge job queue",
    keywords: "python redis workers retries",
    text: "Fenced leases recover failed jobs. A verified run completed 100 jobs using 8 workers.",
    url: "/projects/taskforge",
  },
  {
    id: "kernel",
    title: "Bax OS operating system",
    keywords: "c kernel bootloader",
    text: "BIOS boot into a C kernel with keyboard input.",
    url: "/projects/bax-os",
  },
  {
    id: "person",
    title: "Julian background",
    keywords: "experience internship",
    text: "Computer Science student at North Carolina A&T.",
    url: "/#about",
  },
];
test("specific project queries rank the matching implementation", () => {
  assert.equal(
    retrieve("How does TaskForge recover failed jobs?", notes)[0].id,
    "queue",
  );
  assert.equal(
    retrieve("Explain the C kernel bootloader", notes)[0].id,
    "kernel",
  );
});
test("unknown and empty queries do not invent source matches", () => {
  assert.deepEqual(retrieve("favorite pineapple recipe", notes), []);
  assert.deepEqual(retrieve("what is it", notes), []);
});
test("follow-up context disambiguates shared terms", () => {
  assert.equal(
    retrieve("What does that kernel do?", notes, "Tell me about Bax OS")[0].id,
    "kernel",
  );
});
test("general programming questions do not attach unrelated portfolio sources", () => {
  assert.equal(isPortfolioQuestion("Explain a binary search tree"), false);
  assert.equal(isPortfolioQuestion("How does TaskForge work?"), true);
  assert.equal(
    isPortfolioQuestion("What about its tests?", "Explain TaskForge"),
    true,
  );
});
test("unknown personal details are explicitly blocked instead of guessed", () => {
  assert.equal(
    unsupportedPersonalQuestion("What is Julian’s favorite food?", notes),
    true,
  );
  assert.equal(
    unsupportedPersonalQuestion("What did Julian build?", notes),
    false,
  );
});
test("extractive summaries remain grounded and bounded", () => {
  const summary = summarizeNote(notes[0], "recover jobs");
  assert.ok(summary.includes("leases"));
  assert.ok(summary.length <= 620);
});
