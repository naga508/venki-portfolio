// Blog posts. To add a post, append an object here.
// body blocks: { type: 'p' | 'h2' | 'code', text } or { type: 'ul', items: [...] }

export const posts = [
  {
    slug: 'the-null-result-that-taught-me-more',
    title: 'The null result that taught me more than a win',
    date: '2026-11-20',
    tags: ['fine-tuning', 'agents', 'evaluation'],
    summary:
      'I fine-tuned a small Gemma into a software-engineering agent. It got worse. Here is why that was the most useful experiment I ran all year.',
    body: [
      {
        type: 'p',
        text: 'The plan was simple: take the smallest Gemma 4 model, QLoRA-fine-tune it on tool-use trajectories from a software-engineering agent harness, and watch it get better at fixing real repository bugs. Training loss dropped cleanly from 1.19 to 0.49. By every number I was used to trusting, it was working.',
      },
      {
        type: 'p',
        text: 'Then I ran the held-out A/B evaluation. On 22 tasks the model had never trained on, the base model and the fine-tuned adapter both resolved exactly zero. Worse, the adapter actually produced a patch less often than the base model (4 of 22 vs 13 of 22), spending its tool-call budget looping without ever committing an edit. A paired sign test put the regression at p around 0.012. A clean, honest null result.',
      },
      { type: 'h2', text: 'Why lower loss lied' },
      {
        type: 'p',
        text: 'The trajectories I trained on were verified and correct, but they were not how the model actually behaves under its own budget and pacing at inference time. Teaching a model to imitate a tidy reference trajectory does not teach it to recover when its own messy trajectory goes off the rails. Lower loss on someone else\u2019s trajectory is not the same thing as a better agent.',
      },
      { type: 'h2', text: 'What I would do next' },
      {
        type: 'ul',
        items: [
          'On-policy data: sample the model\u2019s own rollouts and reinforce the ones that pass, instead of imitating reference patches.',
          'Patch-level metrics, not token loss: measure whether the final diff applies and resolves the task.',
          'Gold and empty controls: always run a known-good trajectory and a do-nothing baseline so you can separate a real gain from noise.',
        ],
      },
      {
        type: 'p',
        text: 'An independent competitor reached the same conclusion at much larger scale, which was reassuring. The point of the project was never the adapter. It was the harness: a verified synthetic-trajectory generator, a reproducible held-out split, and an A/B eval honest enough to tell me I was wrong.',
      },
    ],
  },
  {
    slug: 'did-it-learn-or-memorize',
    title: 'Did it learn the concept, or memorize the words?',
    date: '2026-05-10',
    tags: ['evaluation', 'benchmarks', 'llm'],
    summary:
      'Building ConceptProbe: a procedural benchmark that separates genuine concept learning from surface-pattern matching across frontier models.',
    body: [
      {
        type: 'p',
        text: 'Most benchmarks have a leak problem: by the time a model is evaluated on them, something very close to the test set has probably been seen in training. So a high score can mean the model learned the underlying concept, or it can mean the model memorized the surface form of the questions. Those are very different things, and a single number cannot tell them apart.',
      },
      { type: 'h2', text: 'The trick: control the surface' },
      {
        type: 'p',
        text: 'ConceptProbe uses deterministic concept generators that produce arbitrarily many instances of the same concept while independently varying the vocabulary, framing, and structural complexity. The same boolean concept can be dressed in familiar math vocabulary or in entirely novel, invented vocabulary. A model that truly learned the structure should perform about the same either way. A model that is pattern-matching on surface forms should fall off a cliff when the words change.',
      },
      {
        type: 'p',
        text: 'Across 2,596 automated evaluations spanning 7 frontier models, I measured a 0.373 cross-task performance gap between the familiar-vocabulary and novel-vocabulary versions of the same concepts. That gap is the memorization showing through.',
      },
      { type: 'h2', text: 'The takeaway' },
      {
        type: 'p',
        text: 'If you want to know whether a model generalizes, do not just make the test harder. Make it the same difficulty but wear different clothes: hold the structure fixed while you change the surface. A custom Sample Efficiency Index let me compare how quickly each model closed that gap as it saw more examples. The headline number is less interesting than the method, procedural generation turns a static benchmark into a controlled experiment.',
      },
    ],
  },
];

export function getAllPosts() {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug) || null;
}
