---
title: "The Oven That Runs Hot"
url: https://xanderpico.com/resources/the-oven-that-runs-hot/index.html
author: Alex Pico
published: 2026-12-29
updated: 2026-12-29
kind: essay
thread: "Experience vs Language"
thread_url: https://xanderpico.com/threads/experience-vs-language.html
summary: "If AI models updated every hour, would that settle the argument about experience?"
---
[Figure: A page shows six identical loaves. In a real oven, loaves darken from gold to burnt black toward one glowing back corner.]

Experience vs Language, 4 of 5

# The Oven That Runs Hot

If AI models updated every hour, would that settle the argument about experience?

I started with a hunch. A brain is a physical network whose connections change slowly, perhaps mostly during sleep or over months of practice. A released AI model is usually a network whose connections don’t change at all. Over a minute or two, then, how different are they? Maybe the argument over whether machines must learn from experience is only about longer stretches of time, and would end if we updated the models often enough.

Part of that holds up. The part that doesn’t points to a better question.

Take the short stretch first. Researchers at Google DeepMind had twenty language models play rock-paper-scissors, 500 rounds to a game, against an opponent that always played the move that beats whatever the model had played most. The models weren’t told this. Their connections stayed fixed, and their only clue to the opponent was the record of play so far. Ten of the twenty scored at least as well as a classic learning program that adjusts itself as it plays.1 A model could stay frozen and still, in this game, keep up with a learner.

So far, so good for the hunch. The brain and a frozen model might look alike for a few minutes, but now stretch the time out, and let the model change too. What happens as its updates come closer together?

Update it monthly, and it is no longer stuck on the day it was released. That answers the complaint that it never learns again. But a monthly helping of new articles is still just reading. A model could take in the news every hour and never find out what happened to anyone who followed its advice.

Update it daily, from its own successes and failures, and it begins to resemble a brain after a night’s sleep. Shopify says it retrains its assistant for shop owners every day, using failures found in real use.2 That is learning from consequences. But whose? A sleeping brain replays its own recent experience. Shopify’s assistant learns from anonymized sessions across millions of shops, and the company describes no separate model for any one of them.2

Update it every hour or two, and there is little waiting left to remove. This, too, already happens. Cursor, which makes software for programmers, said in 2025 that it was rolling out new versions of a model suggesting your next edit throughout the day, each cycle taking an hour and a half to two hours, on a service handling more than 400 million requests a day.3 Khurram Javed, who founded a company with Richard Sutton to build machines that learn from their own experience, counts this as continual learning.4 No leading chat model was publicly known to do anything like it as of late November.5 Still, if the clock were the whole dispute, here is a model for which it would be nearly over.

Javed isn’t satisfied, though, and his reason has nothing to do with the clock. He wants to teach his own copy something specific, and he doesn’t “want to fight with 100,000 other people” over what it learns.4

The crowd is there for a reason. Push a network hard toward one new experience and it can overwrite what it already knew. In one study, training a model on new facts cut its score on older questions by 89 percent with the ordinary method, though by only 11 percent with a more selective one.6 Javed’s account, as an outsider with a rival approach, is that Cursor gets around this by learning from a large batch of many people’s sessions at once.4 If he’s right, speed is, for now, bought with numbers. Robots are heading the same way: Figure says 400 of its humanoids upload their attempts at loading dishwashers every five minutes, and get an updated model back.

Imagine a bakery chain with ten thousand kitchens and one shared recipe, rewritten every hour from how every loaf turned out. It would be a very good recipe. One kitchen’s burnt batch would spare all the others. But suppose your oven runs hot at the back. Other ovens run cold, or hot at the front, and in the average yours disappears. Rewrite the recipe every minute and it still won’t know your oven.

A crowd can teach you what usually works. Finding out what works here takes someone who stays here.

You could tape a note above the oven, of course, and for one hot spot that might be plenty. An earlier essay in this series looked at what notes can and can’t do. My question here is what faster updates would settle, and they wouldn’t settle this.

So go to the last setting: one model, updated at every moment from its own stream of actions and results. This is what Sutton and Javed are asking for. And here, oddly, speed stops being the goal. Sutton’s proposed cure for overwriting begins by giving each connection its own rate of change, with most of them moving in tiny steps.4 He calls the problem “totally curable”,4 but he has also reportedly said he can’t yet show his full design working at large scale.7 So how fast does a mind have to change? In a few places, all at once. In most places, barely at all.

That’s why I’d stop asking how often a model updates and ask something else. Take two copies of the same model. Put them to work in two different places for a year and let them learn only from how their own work turns out. Then take away their notes and compare them. Has each become better than the other at its own job? Can both still do what they could do on the first day? These are the crucial tests to pass.

Two frozen copies would come back identical and obviously fail. So would two copies sharing an hourly update, however much they had learned, because they would have learned it together. A pair that passed would have learned from experience in the sense I care about, even if each had been updated only once at the conclusion of the trial.

Passing this test may not be necessary for intelligence. You could fairly say that the shared model has one enormous life, lived in ten thousand kitchens at once, and for many jobs that may be the better kind to have. But it is a different kind of mind from ours. Send two apprentices from the same bakery to different towns, and a year later nobody asks how quickly their brains changed. You’d just expect each of them to know their own oven.

## Sources

1. [Dissecting in-context continual learning under passive and active non-stationarity](https://arxiv.org/abs/2612.16519). Wang and others, Google DeepMind, arXiv, December 11, 2026. Relevant pages read.
2. [Sidekick’s continual learning loop](https://shopify.engineering/sidekicks-continual-learning-loop). Shopify Engineering, August 5, 2026. Relevant passages read.
3. [Improving Cursor Tab with online RL](https://cursor.com/blog/tab-rl). Cursor, September 12, 2025. Relevant passages read.
4. [Rich Sutton and Khurram Javed: why AI models stop learning, and how to start it again](https://sequoiacap.com/podcast/rich-sutton-and-khurram-javed-why-ai-models-stop-learning-and-how-to-start-it-again). Sequoia Capital, Training Data podcast, August 18, 2026. Transcript read in part.
5. [Continual learning fact sheet](https://futuresearch.ai/fact-sheets/continual-learning/). FutureSearch, November 2026. Read; its own sources not opened.
6. [Continual Learning via Sparse Memory Finetuning](https://arxiv.org/abs/2510.15103). arXiv, 2025. Abstract only.
7. [Richard Sutton talks vision for superintelligence in Dertouzos Lecture on May 13](https://thetech.com/2026/05/28/sutton-rl-lecture). The Tech, May 28, 2026. Read; quotes are second-hand.

[Search the 7 facts behind this essay](https://xanderpico.com/resources/experience-vs-language-facts/index.html#essay-4)

---

## About this page

- Cite as: Alex Pico. “The Oven That Runs Hot.” xanderpico.com, published December 29, 2026. https://xanderpico.com/resources/the-oven-that-runs-hot/index.html
- Thread: [Experience vs Language](https://xanderpico.com/threads/experience-vs-language.md)
- Previous in this thread: [The Mistakes Nobody Recorded](https://xanderpico.com/resources/the-mistakes-nobody-recorded/index.md)
- Next in this thread: [Most I’ve Seen](https://xanderpico.com/resources/most-ive-seen/index.md)
- Updates for this thread: https://xanderpico.com/feeds/experience-vs-language.xml
- Site index: https://xanderpico.com/llms.txt · connections between threads: https://xanderpico.com/site.json
