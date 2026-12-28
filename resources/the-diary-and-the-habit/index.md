---
title: "The Diary and the Habit"
url: https://xanderpico.com/resources/the-diary-and-the-habit/index.html
author: Alex Pico
published: 2026-12-27
updated: 2026-12-27
kind: essay
thread: "Experience vs Language"
thread_url: https://xanderpico.com/threads/experience-vs-language.html
summary: "When an AI learns something, does the lesson stay in its notes or change the reader?"
---
[Figure: A winding line in an open diary continues as a worn earth path through tall grass, where a woman in red walks on.]

Experience vs Language, 2 of 5

# The Diary and the Habit

When an AI learns something, does the lesson stay in its notes or change the reader?

A patient known as H.M. had an operation that left him barely able to form new memories. Researchers had him practice drawing while watching his hand in a mirror. He got better over ten tries and kept the skill across three days. But he had no recollection of ever having done it.1

He had the habit without the diary.

Today’s AI assistants are mostly built the other way around. They can keep notes about you and your work, and reread them before each job. But the model reading the notes is usually the same one you started with. It has the diary without the habit.

I think that difference is what the argument over “experience” in AI is really about.

The argument is usually told like this. One side says a machine can become intelligent by learning from what people have written. The other, led by Richard Sutton, says it has to learn from what happens when it acts.2

Listen a little longer and the disagreement moves. In an interview this year, Sutton called language, and learning from others, “extremely important.” His cofounder, Khurram Javed, had no quarrel with pre-training, the long training on existing data that comes before a model is released. His complaint was about what comes next: “when I’m using the model, it stops learning.”

Moments earlier, an interviewer said that assistants do learn memories about their users. Sutton’s answer was four words: “Their weights never change.”3

Weights are the numbers inside a model that training adjusts. Notes are something the model reads. Weights are what does the reading.

So two questions have become tangled. Where does a lesson come from, words or the world? And where does it go, into the diary or into the reader? The first question gets most of the attention. The second is the one I’d watch.

A diary alone can do a great deal. ARC-AGI-3 is a set of small games with no instructions, built so that a player has to explore and work out the rules. One model, GPT-6 Astra, was tested in two setups. In the first, older moves dropped out of view, and all that survived of them was whatever the model had chosen to note down. In the second, its past was condensed into a summary and carried forward. With its step-by-step reasoning switched off, it scored 35% in the first setup and 97% in the second. ‘The Skipper’s Log’ gave its best scores, with reasoning on: 62.7% and 99.9%.4

The setups differed in more ways than one, so we can’t give the summaries all the credit. But the weights were the same in both. Anyone who says a fixed model can’t learn its way around an unfamiliar place has to explain that result.

Still, remembering your way through a game is one thing. Does a diary make you better at the next?

A November study called Continual-ARC tested this with visual puzzles. A small model was given help from a stronger one, in several forms. Two matter here. The first was a diary: all 71 of the stronger model’s saved files, put in front of the small model every time. The second was closer to a habit: the small model’s weights were trained on the stronger model’s worked replies.

On puzzles of a kind that had already come up, the two did about equally well. On new kinds, the saved files gave no measurable help. The model that was trained, however, solved 49% of the new puzzles, against about 33% for the same model with no training and no files.5

That is the diary and the habit, pulled apart. For this small model, the notes brought back what had been met before. Only the training carried over to what hadn’t.

It would be easy to score this as a win for Sutton. But look at what did the training: 21 million tokens, or word-pieces, of another model’s explanations. The lesson that stuck came from language. When the researchers tried to train the small model on the results of its own games, it stalled after a few early wins.5 Nor was this an even contest between notes and training, because those explanations were far more than the model could ever have read at once.

A second study, from Princeton and Meta, comes closer to learning from experience. When a model failed a task, it was told so, though not given the right answer. It then wrote its own lesson about what went wrong. On one set of tasks, training that lesson into a small add-on to the weights beat putting it in front of the model as text, by about 10 percentage points. But a running file of lessons gathered across tasks, closer to a real diary, came within 2.5 points of the trained version. In a small test, lessons from easier tasks also helped with harder ones it hadn’t seen: 51% solved, against 43% for simply trying twice.6

Notice who did what. The world, or at least a grader, said “wrong.” Words worked out why. And the change went into the model. Each side of the debate owns a piece of that improvement.

This is early evidence. Both studies trained small or mid-sized models. The stronger model in the puzzle study did get a little better at new puzzles from its own notes, though the gain was small.5 And the leading models are closed, so no outside study has run the same comparison on them. Perhaps a good enough reader needs only a good enough diary. Dwarkesh Patel, who has interviewed Sutton, now bets that very long working sessions as in-context diaries will probably do the job.7 He could be right.

If the early results hold, though, where a lesson is kept matters well beyond the lab, because a diary has virtues a habit lacks. You can open it. You can cross out what’s wrong. You can hand it to a different model. The authors of the second study grant much of this themselves: written lessons “transfer across model families and remain human-interpretable,” while lessons in the weights “remain model-specific.”6

So picture an AI assistant that has worked with you for five years. If all it has is a diary, you can take those five years with you, but it may never have become good at working with you. If it retained new skills and knowledge as habit, it may be very good, but you can’t see what it learned, fix it, or leave with it.

That’s what I think is at stake: whether a machine can get better through its time with us, and whether we can still read, correct and keep what it learned.

I’d want both, in a particular order. Keep the diary as the original. Treat the habit as a copy, trained from the diary, that you can throw away and train again when you find a mistake or a better model comes along. None of these studies tests that whole arrangement, so call it a bet.

There’s a simple question to ask about the next AI that is said to learn from experience. What changed, the diary or the one reading it?

## Sources

1. [The legacy of patient H.M. for neuroscience](https://pmc.ncbi.nlm.nih.gov/articles/PMC2649674/). Squire, Neuron, January 15, 2009. Read.
2. [Richard Sutton: father of RL thinks LLMs are a dead end](https://www.dwarkesh.com/p/richard-sutton). Dwarkesh Podcast, September 26, 2025. Transcript read.
3. [Rich Sutton and Khurram Javed: why AI models stop learning, and how to start it again](https://sequoiacap.com/podcast/rich-sutton-and-khurram-javed-why-ai-models-stop-learning-and-how-to-start-it-again). Sequoia Capital, Training Data podcast, August 18, 2026. Transcript read in part.
4. [OpenAI’s GPT-6 Astra on ARC-AGI-3](https://arcprize.org/blog/astra). ARC Prize, September 3, 2026. Read.
5. [Continual-ARC: measuring skill acquisition over a working lifetime](https://arxiv.org/abs/2611.14505). Lenton, Arif and Mahmood, arXiv, November 2026. Read in part; scores recounted from the authors’ released files.
6. [Don’t forget what you just learned: self-directed repair turns agent mistakes into lasting lessons](https://arxiv.org/abs/2610.31846). Kansal and others, Princeton and Meta, arXiv, 2026. Read in part.
7. [The avalanche that hit math is coming for AI development](https://www.dwarkesh.com/p/rsi). Dwarkesh Patel, 2026. Relevant section read.

[Search the 9 facts behind this essay](https://xanderpico.com/resources/experience-vs-language-facts/index.html#essay-2)

---

## About this page

- Cite as: Alex Pico. “The Diary and the Habit.” xanderpico.com, published December 27, 2026. https://xanderpico.com/resources/the-diary-and-the-habit/index.html
- Thread: [Experience vs Language](https://xanderpico.com/threads/experience-vs-language.md)
- Previous in this thread: [The facts behind Experience vs Language](https://xanderpico.com/resources/experience-vs-language-facts/index.md)
- Next in this thread: [The Mistakes Nobody Recorded](https://xanderpico.com/resources/the-mistakes-nobody-recorded/index.md)
- Updates for this thread: https://xanderpico.com/feeds/experience-vs-language.xml
- Site index: https://xanderpico.com/llms.txt · connections between threads: https://xanderpico.com/site.json
