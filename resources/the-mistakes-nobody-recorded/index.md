---
title: "The Mistakes Nobody Recorded"
url: https://xanderpico.com/resources/the-mistakes-nobody-recorded/index.html
author: Alex Pico
published: 2026-12-28
updated: 2026-12-28
kind: essay
thread: "Experience vs Language"
thread_url: https://xanderpico.com/threads/experience-vs-language.html
summary: "What robots and self-driving cars show about where records run out."
---
[Figure: A page shows a straight stack of cups. Beside it, a robot arm's real stack leans further with each cup above a red one.]

Experience vs Language, 3 of 5

# The Mistakes Nobody Recorded

What robots and self-driving cars show about where records run out.

A robot is making espresso. It picks up the portafilter, the handled metal basket that holds the coffee, and grips it at the wrong angle. Nothing bad happens yet. A little later it tries to fit the basket into the machine, and struggles. The insertion looks like the mistake. The real mistake was the grip.1

The example comes from Physical Intelligence, which builds AI models for robots. A common way to teach a robot is to record people guiding it through a job, then train it to imitate them. The company says it isn’t hard to get a robot to succeed half the time this way. Getting it to succeed every time is very hard.1

Its explanation is worth remembering. The robot makes a small error, as any model will. That error puts it somewhere slightly different from anything in its training. There it is more likely to err again, and worse. Small mistakes can be fixed. The pile-up sinks the job.1

So the recordings have a hole in them, and the hole has a particular shape. They show the situations other people got into. They don’t show the ones this robot will get itself into, because those haven’t happened yet. In “The Skipper’s Log”, the gap was what the expert didn’t write down; here, it is the mistakes only this learner will make.

That hole matters to a bigger argument. Some AI researchers think a machine can become intelligent by learning from what people have written. Others, led by Richard Sutton, think it has to learn from its own experience. Machines that move suggest where one kind of learning hands over to the other.

Start with what language contributes, which is a lot. Many robot models begin with a system trained on text and images from the web, with movement added afterwards. In one of Physical Intelligence’s studies, keeping web content in the training helped most when the robot had to pick up objects it had never seen.2

Then the robot has to move. In December 2026 the company reported putting two leading general-purpose AI models in charge of robots. They understood commands very well, it said, but struggled with precise steps, and their errors compounded rapidly over longer tasks. By its estimate, they got about halfway through jobs that take a skilled person, operating the same robot, 32 seconds for one model and 20 for the other. The company’s own new model got halfway through jobs of just under seven minutes.3

Other tests point the other way. On a simulated two-armed robot benchmark, one of those same general models scored above all but one entry on the leaderboard.4 The contest is open. What matters here is how the errors piled up.

Cars raise the same question. Tesla describes a single network that takes in camera images and puts out the next driving action, trained on a selection from what it calls 500 years of driving.5 It’s not a written log, but is it experience?

It was experience, for the people driving. For the car it is another record, richer than text but still an account of what happened to someone else. Tesla says it searches the footage for rare, awkward moments, which must help.5 But those are other drivers’ awkward moments, reached through other drivers’ habits.

Tesla’s head of AI, Ashok Elluswamy, said something close to this in October 2025. Train a model on lots of data from drivers, he said, and its performance on recordings “might look amazing but then it may not translate well to how the car actually drives.” He said there were many reasons and didn’t go into them. Compounding mistakes might be one of them.5

Tesla and Waymo have both built simulators that generate a road scene and change it in response to what the car does.56 A recording plays on however you steer. In a simulator the machine’s own choices have consequences, though only in an imitation of the world that was itself learned from recordings.

This is why I don’t think the important line runs between words and movement. Text, video and 500 years of driving all sit on the same side of it. On the other side is whatever happens because of what you just did.

Physical Intelligence’s remedy was to let the robot cross that line. People stepped in to correct it when it went wrong, and it also practiced alone, learning from which attempts turned out well. On espresso, the company says, both the success rate and successes per hour more than doubled.1

Practice builds on the records; it doesn’t replace them. In the company’s tests of its newest model on short tasks, the robot got 83 percent of the way through on average. Without the step that learns from outcomes, it still got 79.3 The records take a machine a long way. Practice begins to fill the gap that remains.

Humanoid robots are worth a look too. The plans are grand. Hyundai intends to put Boston Dynamics’ Atlas to work in its Georgia factory in 2028 and on assembling components in 2030.7 Elon Musk expects a useful Tesla robot, made at scale, in late 2027; the latest version has already missed the company’s own debut date.8

The results are smaller and more interesting. In a trial Boston Dynamics published on December 16, Atlas completed 98 of 100 jobs putting car parts in order for assembly, including those done with human help. Someone had to step in about every 20 minutes, usually to give extra instructions. At one point it dropped a part, picked it up, and set it on a shelf for checking.7 This may have been a set procedure, and I can’t credit practice. But for judging a robot, I’d take that reaction to a dropped part over a hundred routine successes.

On December 22 another robot maker, Figure, showed 400 humanoids loading dishwashers around the clock. Every five minutes, it says, all 400 upload their attempts, successes and failures alike, and it uses them to fine-tune its models and send updates back.9 It has published no success rate.10 If the method works, this is a factory for making mistakes, which may be just what was missing.

So who is right? For a one-off question, the writing side has a strong case. The answer goes out and the job is complete. Physical Intelligence makes this narrower point: compounding errors are less of a problem for a system that only has to produce a fixed answer.1

In the physical world, once each action sets up the next, Sutton’s side has the better of it. That covers robots and cars. I suspect it also covers chatbots, as they are handed long jobs in which step nine depends on what they did in step two. No body is required, only consequences.

Other people can tell you much of what they know, including the mistakes they made. They can’t tell you about yours. You have to go and make those.

## Sources

1. [π*0.6: a VLA that Learns from Experience](https://www.pi.website/blog/pistar06). Physical Intelligence, November 2025. Read.
2. [VLAs that Train Fast, Run Fast, and Generalize Better](https://www.pi.website/research/knowledge_insulation). Physical Intelligence, 2025. Read.
3. [π1: Expanding the Horizon of Physical Autonomy](https://www.pi.website/blog/pi1). Physical Intelligence, December 16, 2026. Read.
4. [The Year in Humanoids: What Happened in Humanoid Robotics and Physical AI in 2026](https://www.humanoidsdaily.com/features/humanoid-robotics-physical-ai-2026-year-in-review). Humanoids Daily, December 2026. Relevant sections read.
5. [A Peek into Tesla’s Autonomous Future: Core Tech Revealed by VP Ashok Elluswamy (talk transcript)](https://ceointerviews.ai/interview/721812/). CEO Interviews, October 2025. Transcript read in part.
6. [The Waymo World Model: A New Frontier For Autonomous Driving Simulation](https://waymo.com/blog/2026/02/the-waymo-world-model-a-new-frontier-for-autonomous-driving-simulation/). Waymo, February 2026. Read in part.
7. [Hyundai’s Atlas Shows Ability to Recover From Mistakes in Factory Trial](https://www.businesskorea.co.kr/news/articleView.html?idxno=283986). BusinessKorea, December 2026. Read.
8. [When will Tesla finally show the Optimus V3 robot?](https://teslanewswire.com/articles/tesla-optimus-v3-gen-3-no-reveal-date-shareholder-meeting-dec-2026). Tesla Newswire, December 2026. Read.
9. [Introducing The Loop: real-world reinforcement learning at fleet scale](https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale). Figure, December 22, 2026. Read.
10. [Figure Puts 400 Humanoids in One Building to Learn Dishwasher Loading by Trial and Error](https://www.humanoidsdaily.com/news/figure-the-loop-400-robots-real-world-reinforcement-learning). Humanoids Daily, December 2026. Read.

[Search the 13 facts behind this essay](https://xanderpico.com/resources/experience-vs-language-facts/index.html#essay-3)

---

## About this page

- Cite as: Alex Pico. “The Mistakes Nobody Recorded.” xanderpico.com, published December 28, 2026. https://xanderpico.com/resources/the-mistakes-nobody-recorded/index.html
- Thread: [Experience vs Language](https://xanderpico.com/threads/experience-vs-language.md)
- Previous in this thread: [The Diary and the Habit](https://xanderpico.com/resources/the-diary-and-the-habit/index.md)
- Next in this thread: [The Oven That Runs Hot](https://xanderpico.com/resources/the-oven-that-runs-hot/index.md)
- Updates for this thread: https://xanderpico.com/feeds/experience-vs-language.xml
- Site index: https://xanderpico.com/llms.txt · connections between threads: https://xanderpico.com/site.json
