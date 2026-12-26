---
title: "The Skipper’s Log"
url: https://xanderpico.com/resources/the-skippers-log/index.html
author: Alex Pico
published: 2026-12-26
updated: 2026-12-26
kind: essay
thread: "Experience vs Language"
thread_url: https://xanderpico.com/threads/experience-vs-language.html
summary: "The better the expert, the less a record of what they did can tell you about why."
---
[Figure: A straight ink line on a page continues as the wake of a sailboat, whose skipper steers hard against a strong sideways current.]

Experience vs Language, 1 of 5

# The Skipper’s Log

The better the expert, the less a record of what they did can tell you about why.

A skipper is sailing home across a strong current. She feels it pushing the boat to the left, so she holds the wheel to the right, and the boat goes straight. When the current eases, so does her hand. In the log she writes down how she held the wheel and which way the boat went.

Now give that log to someone who has never sailed. On page after page the wheel moves and the boat goes straight. The sensible conclusion is that the wheel does nothing.

Every entry is true. What’s missing is the current, which she felt and reacted to, but didn’t write down. And the better she is, the worse the problem gets. A perfect skipper cancels the current exactly and leaves no sign that it was there. A beginner who ignored it and wandered all over the bay would have left a more useful log.

The skipper comes from a recent paper on machines that learn from records.1 The perfect one and the beginner are added here. Together they show what one side of a big argument about AI has got right, and what it hasn’t yet shown.

The argument is about whether a machine can become intelligent by learning from what people have written. In 2023 Ilya Sutskever, then chief scientist at OpenAI, put the case for: “Predicting the next token well means that you understand the underlying reality that led to the creation of that token”.2 (A token is a word or a piece of one.) People write about the world, so a machine that predicts their writing well enough has to learn about the world too.

Richard Sutton, a pioneer of machines that learn by trial and reward, disagrees. He says language models “have the ability to predict what a person would say. They don’t have the ability to predict what will happen”.3 For him, a machine has to act, see what follows, and keep learning from it.

This often sounds like a quarrel about how much of the world fits into words. A surprising amount does. A model trained on text can tell you that an axolotl is pink, though it has never seen one.4

The skipper points to a different problem. You can learn what an action does from someone else’s records, but only on certain conditions. They must have tried the actions you care about, and they must have chosen them using only what you can see too, give or take some chance.1 If they were responding to something they left out, more pages won’t help. A million voyages logged the same way will still tell you that the wheel does nothing.

People leave things out all the time. A doctor orders a test because a patient looks gray. A manager drops a plan because the room went quiet. The test and the dropped plan go into the record, and the reason often doesn’t.

People also write manuals, and a good sailing manual explains currents. The paper is about records of actions, so stretching it to cover all human writing is an interpretation, and manuals are the best reason to be careful with it. But a manual can only tell you that currents exist and how to look for one. It can’t tell you how hard the water is pushing this morning. Someone has to report that, or you have to take the wheel.

When you steer, you know why the wheel moved, because you moved it. You can even turn it for no reason except to see what happens. Khurram Javed, who founded a company with Sutton, takes up Sutton’s example of saying the word “Paris”. Someone can tell you the answer is Paris, but nobody can tell you how to move your own tongue to say it. “Only I know that,” he says.5

So what happens when a machine raised on text gets the wheel? This year brought a good test. ARC-AGI-3 is a set of small games with no instructions. The player has to work out the rules, and even the goal, by trying things. When it launched in March, the leading AI systems scored under 1%.6 In September OpenAI’s GPT-6 Astra scored 99.9% in its best set-up. In a slightly different run it used fewer moves than the median human tester on 96% of levels.7

Astra came to those games from language, while its weights, the numbers set by training, stayed fixed as it played.7 But it did need to remember. In the basic set-up, where the oldest moves drop out of view, its score was 62.7%. The better set-up kept its earlier reasoning and replaced old moves with a running summary.7

There are reasons for caution. This is the organizers’ own report, labs may have trained newer models on similar games, and each game runs by fixed, deterministic rules.7 Real water does.

Still, reading and steering seem to work together. In another test, models had to discover the laws of invented physical worlds. Two of the strongest did better with experiments they had chosen than with random ones. Weaker, open models showed little difference.8 Having the wheel isn’t enough if you don’t know what to try.

Nor is it enough if you won’t believe what you feel. One strong model in that test measured a pull roughly seven times too big for its theory, and put it down to noise.8

Sutton’s side, then, is right that there’s a hole in the record, and that acting is a way to fill it. It hasn’t shown that a machine must start from experience, and it doesn’t always claim to. “We can do as much pre-training as we want,” Javed says. “That’s okay”.5 Their complaint is that learning stops afterwards, because the weights no longer change.

Whether they have to change is still open. The games suggest that a good memory can go a long way without it. In one study of small puzzles, though, notes gave little or no help on new kinds of task, while changing a small model’s weights gave a real gain. But that model was learning from a stronger model’s written answers. An attempt to teach it from its own results didn’t work reliably.9 Sutton has reportedly acknowledged that he can’t yet show his own design working at large scale.10

What’s at stake is what we do next. If machines simply hadn’t read enough, we could give them more to read. But if the trouble is that someone else was steering, more logs from the same skippers will have the same hole in them. The machine will have to act for itself, make mistakes and remember them. That’s a harder thing to agree to because there may be people on the boat.

It also changes what to ask when someone tells you an AI has learned a job from the experts. How much it has read matters, but so does what the experts wrote down and what was omitted. Then ask whether the machine has had a turn at the wheel, in these waters, and whether it retained what it found out.

## Sources

1. [Counterfactual World Models: JEPAs That Reason About “What If”](https://arxiv.org/abs/2611.24778). Balestriero, arXiv, November 18, 2026. Main text read; proofs not checked.
2. [Ilya Sutskever: Why next-token prediction could surpass human intelligence](https://www.dwarkesh.com/p/ilya-sutskever). Dwarkesh Podcast, March 27, 2023. Transcript read.
3. [Richard Sutton: father of RL thinks LLMs are a dead end](https://www.dwarkesh.com/p/richard-sutton). Dwarkesh Podcast, September 26, 2025. Transcript read.
4. [Learning visual appearance from language is mediated by causal intuitive theories](https://escholarship.org/uc/item/7cr4t81h). Hauptman, Keil, Landau and Bedny, Cognitive Science Society, 2025. Read.
5. [Rich Sutton and Khurram Javed: why AI models stop learning, and how to start it again](https://sequoiacap.com/podcast/rich-sutton-and-khurram-javed-why-ai-models-stop-learning-and-how-to-start-it-again). Sequoia Capital, Training Data podcast, August 18, 2026. Transcript read in part.
6. [ARC-AGI-3: a new challenge for frontier agentic intelligence](https://arxiv.org/abs/2603.24621). ARC Prize Foundation, March 24, 2026. Extract only.
7. [OpenAI’s GPT-6 Astra on ARC-AGI-3](https://arcprize.org/blog/astra). ARC Prize, September 3, 2026. Read.
8. [DiscoverPhysics: benchmarking LLMs for out-of-the-box scientific thinking](https://arxiv.org/abs/2605.26087). Wiemann, Smith and others, arXiv, 2026. Main sections read.
9. [Continual-ARC: measuring skill acquisition over a working lifetime](https://arxiv.org/abs/2611.14505). Lenton, Arif and Mahmood, arXiv, November 2026. Read in part; scores recounted from the authors’ released files.
10. [Richard Sutton talks vision for superintelligence in Dertouzos Lecture on May 13](https://thetech.com/2026/05/28/sutton-rl-lecture). The Tech, May 28, 2026. Read; quotes are second-hand.

[Search the 11 facts behind this essay](https://xanderpico.com/resources/experience-vs-language-facts/index.html#essay-1)

---

## About this page

- Cite as: Alex Pico. “The Skipper’s Log.” xanderpico.com, published December 26, 2026. https://xanderpico.com/resources/the-skippers-log/index.html
- Thread: [Experience vs Language](https://xanderpico.com/threads/experience-vs-language.md)
- Next in this thread: [The facts behind Experience vs Language](https://xanderpico.com/resources/experience-vs-language-facts/index.md)
- Updates for this thread: https://xanderpico.com/feeds/experience-vs-language.xml
- Site index: https://xanderpico.com/llms.txt · connections between threads: https://xanderpico.com/site.json
