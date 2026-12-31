---
title: "AI found a weakness in everyday cryptography. Which one, and what now?"
url: https://xanderpico.com/resources/ai-cryptography-watch/index.html
author: Alex Pico
published: 2026-12-06
updated: 2026-12-06
kind: tracker
thread: "Passwords in the Age of AI"
thread_url: https://xanderpico.com/threads/passwords-in-the-age-of-ai.html
summary: "Two AI labs say their models found flaws in the mathematics behind some everyday cryptography, and have not said which. What is confirmed, what experts infer, working odds on the main outcomes, and steps for individuals, institutions and governments. Revised as news arrives."
---
TRACKER · PASSWORDS IN THE AGE OF AI · Facts as of December 31, 2026

# AI found a weakness in everyday cryptography. Which one, and what now?

Two AI labs say their models found flaws in the mathematics behind some of the cryptography in daily use. The labs have not said which. On December 30 US agencies listed the algorithms to move off first. This page tracks what is confirmed, what experts infer, how likely the main outcomes are, and what to do about it.

**This page changes.** It is a working estimate, not a fixed forecast. I revise the percentages, and whole sections if needed, when the evidence changes. Each revision is listed under Changes to this page with the earlier figure.

## Where things stand

- **Confirmed, and new on December 30:** US agencies listed which algorithms to move off on an accelerated timeline because of the labs' findings. Most urgent: an older signature method called DSA, some outdated key-exchange settings, and a specialized kind called pairing-based cryptography. Next: elliptic curves other than the larger P-384 and P-521, including the very common P-256 and Ed25519.1 They did not say how much weaker any of them is, or how. Anthropic and OpenAI, which each found weaknesses "in the underlying mathematics", have still not said which.2
- **A much nearer date.** The same day the US standards agency NIST marked P-256, Ed25519 and other curves under 384 bits as deprecated now and disallowed after December 31, 2027, except for checking or reading what is already protected.3 That is a rule for systems that must follow NIST standards, not a day on which devices stop working. My reading
- **The leading expert reading now has official support:** experts inferred in early December that the 256-bit elliptic curves are weaker than believed. That family protects phone security chips, passkeys, about half of new web certificates, and Bitcoin. The government has now put it on the list, but has not said it is broken.4,51
- **France and Germany now advise bigger keys.** On December 18 France's cybersecurity agency said recent announcements and research call confidence in the elliptic-curve problem into question, and recommended curves of at least 384 bits as a precaution.6 Germany's agency advises longer keys where a quick move to post-quantum cryptography is not possible, and says consumers do not need to act for now.7 Neither says any curve in use is broken.
- **Not a backdoor story so far.** In October an AI model traced the long-unexplained origin of the most widely used curve to an ordinary 1990s random-number routine, which makes a planted flaw less likely.8
- **The response has started.** Chrome, Edge and now Firefox will all stop trusting certificate authorities' keys on that curve on March 15, 2027; Apple set the same date and requires the authorities themselves to stop signing with those keys from January 15, 2027; Windows will distrust them from February 23, 2027.9 NIST has now published its faster retirement schedule.10,53
- **Senior security figures urge calm.** Nearly 400 security leaders, among them former CISA and US cyber directors, signed a statement that "we are facing significant risks to cryptographic algorithms widely used today" but "we can absolutely handle this, and must be champions of calm".11 Bruce Schneier writes that the elliptic-curve attack "isn't practical enough to subvert any real-world security—yet".12
- **A price, at last.** The Times reports that Anthropic's researchers told top internet companies and government agencies on December 9 that cracking elliptic-curve cryptography would cost "hundreds of millions to billions" for a state and was "a real possibility", with no quantum computer needed.13 That is nation-state money: it fits the official "no immediate and widespread threat" wording,14 and it is why I raised the chance that a state can privately break selected 256-bit keys.
- **My reading:** about 74% that the 256-bit reading is right, about 1% that a deliberate backdoor is ever shown, and about 78% that a typical person sees nothing beyond routine software updates through 2027.
- **What to do today:** keep automatic updates on and keep your passkeys — now also the FIDO Alliance's official advice to consumers.15 Organizations should list where they use 256-bit curves and plan to be off them during 2027.

### How to read the labels

Confirmed stated by the organization itself or by a standard.   Inferred a named expert reasoning from public text.   Speculation a guess, labeled as such by its author or by me.   My reading an estimate made for this page, not a sourced number.

## 1. What AI found, and what it did not

Two separate events are easy to blur together. They point in different directions.

### October: the seed

Confirmed

- Anthropic reported that a Claude model worked out, in under half an hour, where the starting numbers ("seeds") for the main US-standard curves came from.8
- They are output from a standard 1990s random-number routine started from the computer's clock. For the most used curve: August 16, 1997, the 1,842nd draw.8
- The cryptographer who ran a bounty on the question rebuilt the method independently and paid out.16

### December: the warning

Confirmed

- The NSA told operators of national security systems to speed up the move to "post-quantum" cryptography, citing discoveries disclosed by AI companies.17
- Three US agencies said these advances "do not present an immediate and widespread threat".14
- Anthropic and OpenAI said each had separately found weaknesses "in the underlying mathematics", and that they are not publishing methods.2

### Still unknown

Open

- What exactly was found in each listed algorithm. US agencies have named what to replace,1 but not the method or how severe it is. The labs have named nothing.2
- How much cheaper an attack has become. Who could afford one is now roughly answered: a reported estimate puts a break at hundreds of millions to billions of dollars.13
- Whether others can rediscover it. The labs note that "American labs are not the only research labs".2

### Backdoor or weakness?

A **backdoor** would mean someone chose a curve's numbers so that only they could break it. A **weakness** means the mathematics is easier to attack than everyone believed, for anyone who learns how.

The October finding argues against a backdoor: Anthropic says it makes one "much less plausible", and the bounty organizer says it leaves far too little freedom for the scenario critics had described.8,16 It is not proof. Usable candidates earlier in the same run were skipped for reasons nobody can explain, and the origin of the curve's base point is still unknown.8

The December disclosures concern a weakness. The labs say it has "always existed" in the mathematics.2 No source I found links them to a planted flaw. The nearest claim is a question two cryptographers raised in print in 2015, and which one of them is reported to have raised again this week: whether the NSA already knew of such an attack when it stopped allowing the 256-bit standard curve for its own systems.18,19

### Why experts think it is the 256-bit curves

Inferred The NSA advisory asks organizations to list where they use "elliptic curves other than P-384 or P-521", among other older methods.20 Cryptographer Filippo Valsorda reads that as a sign that 256-bit curves "are likely broken or significantly weaker than we thought", while larger curves and RSA hold for now.4 Bruce Schneier says a source told him the standard 256-bit curve was broken in the technical sense of weaker than expected.21 Mozilla, which says it was not briefed, understands there has been "a substantial advance" against at least one widely used system and now treats the common 256-bit curves and RSA-2048 alike as weaker.22,5 Reported A December 7 New York Times story, relayed by Gizmodo, says anonymous sources place the weakness in elliptic-curve cryptography, that it needs no quantum computer, and that Anthropic found it in October and OpenAI in November. A December 9 follow-up reports that Anthropic's researchers told a briefing of top internet companies and government agencies that an attack would cost an adversary "like China" hundreds of millions to billions of dollars, and that they called an attack "a real possibility". I could not read the Times pieces themselves, and no agency or lab has confirmed either.23,13

Confirmed **December 30: the list.** ODNI, the Office of the National Cyber Director, NSA, CISA and NIST advised moving these off "on an accelerated timeline": DSA; deprecated Diffie-Hellman groups; elliptic-curve pairing-based cryptography; and prime-field elliptic curves other than P-384 or P-521, "such as EC DH P-256, EC DSA P-256, or Ed25519". They call the first three "the most vulnerable", to be mitigated immediately, and say elliptic-curve cryptography "should be quickly transitioned".1 RSA is not on the list, though NIST also moved up RSA's own retirement.3 My reading The list's wording also takes in K1 (Bitcoin's curve) and X25519, though it names neither. The most urgent items being DSA and pairings suggests the findings reach beyond 256-bit curves. Reported Officials told reporters that nothing new had been found since December 2 to make things worse, and that the follow-up is meant to help defenders decide where to start.24

Confirmed Two European agencies had moved earlier. France's ANSSI wrote on December 18 that the NSA's announcement, those of large US companies and academic publications lead it to question, in particular, confidence in the elliptic-curve discrete logarithm problem. It recommends curves of at least 384 bits and RSA keys of at least 3,072 bits, the largest possible in both cases.6 Germany's BSI wrote on December 15 that it sees no immediate, large-scale threat to standard methods, and advises longer keys as an interim step where post-quantum cryptography cannot be adopted soon.7 Neither names what the labs found.

Disputed Before the December 30 list, others called the evidence "very thin". They pointed out that the 256-bit standard curve has been missing from the NSA's list since 2015, that recommending a larger curve as fallback would be odd if curves were broken, and that the labs have not demonstrated a break on any public challenge.25,21,26 A former NSA cybersecurity director wrote that elliptic-curve cryptography "is still solid".27

Speculation The most discussed guess is a faster "cube-root" attack. It would cut a 256-bit curve from 128-bit to about 85-bit strength, roughly that of 1024-bit RSA, and would apply to every 256-bit curve equally.26,18 Published cost guesses for breaking one key under that assumption run from over $12 million to about $860 billion.28,29

### Timeline

| 2026 | Event | Status |
| --- | --- | --- |
| Oct 16 | Anthropic publishes the seed finding; the bounty is paid.[8](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s8),[16](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s16) | Confirmed |
| Dec 2 | NSA advisory and three-agency statement. A group of large technology companies backs the guidance.[20](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s20),[14](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s14),[30](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s30) | Confirmed |
| Dec 2 | Valsorda publishes his reading that 256-bit curves are weakened.[4](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s4) | Inferred |
| Dec 3 | NIST promises a faster timeline for retiring older methods.[31](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s31) Chrome says it will stop trusting certificate authorities' 256-bit standard-curve keys on March 15, 2027.[10](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s10) Mozilla, Let's Encrypt and Cloudflare speed up their plans.[22](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s22),[32](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s32),[33](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s33) Let's Encrypt says it is aiming to make its post-quantum Merkle Tree Certificates generally available \"in early February 2027\", and recommends that tools requesting elliptic-curve certificates default to 384-bit keys.[34](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s34) | Confirmed |
| Dec 3 | An Ethereum researcher asserts, without a source, that AI found a better attack on the curve mathematics.[35](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s35) | Speculation |
| Dec 3 to 4 | Bitcoin falls 11 to 14% to a two-year low.[36](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s36) Nine Bitcoin developers make new signature schemes their top priority while saying they know of no concrete attack.[37](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s37) | Reported |
| Dec 4 | Microsoft says its Edge browser will also stop trusting certificate authorities' 256-bit standard-curve keys by March 15, 2027, and its root program says Windows will distrust those keys from February 23, 2027, with timelines for its other products still being evaluated.[38](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s38),[9](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s9) | Confirmed |
| Dec 5 | Anthropic and OpenAI confirm they found the weaknesses and will move their own systems by mid-2027.[2](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s2) | Confirmed |
| Dec 6 to 9 | Nearly 400 security leaders publish a "champions of calm" statement urging faster migration without alarm;[11](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s11) Schneier writes in The Guardian that the elliptic-curve attack is not yet practical, and that a Shanghai lab has published a report on AI-discovered breaks of other schemes.[12](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s12),[39](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s39) | Inferred |
| Dec 9 | The Times reports that Anthropic told a briefing that cracking elliptic-curve cryptography would cost "hundreds of millions to billions" and was "a real possibility", with no quantum computer needed. Anthropic also barred Claude users from developing new methods to break widely used cryptography.[13](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s13) | Reported |
| Dec 7 to 9 | Ten Bitcoin developers, including Pieter Wuille and Matt Corallo, publish a design for a new Bitcoin output type built on the hash-based SHRINCS scheme with a larger-curve option, leaving out Bitcoin's own 256-bit curve: "Confidence in one of these assumptions, secp256k1's ECDLP, seems to be eroding today."[40](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s40) A research preprint claims a faster general method for elliptic-curve discrete logarithms, built on an OpenAI result, but its own authors put the crossover with today's attacks "far beyond the group sizes of deployed curves such as NIST P-256".[41](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s41) | Reported |
| Dec 8 | The Ethereum Foundation says post-quantum and post-AI security is now "the top priority of everyone at the EF, regardless of role" — "Until Ethereum is post-quantum on Mainnet, the EF is in war mode" — and that it is "in favor of targeting a release of Hegotá on Mainnet in Q1 2027", an upgrade that would secure users' transactions on its execution layer, with the plan for the rest of the network still being drafted.[42](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s42) | Confirmed |
| Dec 10 | Apple's root program says P-256 certificate-authority keys must stop signing subscriber certificates on January 15, 2027 and will be blocked on March 15; Mozilla says Firefox will stop trusting them on March 15.[5](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s5) A House Homeland Security subcommittee hearing is told that AI-assisted research "narrowed the margin of safety for certain encryption algorithms, though officials do not see an immediate, widespread threat".[43](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s43) Google says Android "is working to follow similar timelines" for moving off those certificate-authority keys, and tells app developers to "strongly consider migrating server keys off ECDSA P-256 as well".[44](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s44) | Confirmed |
| Dec 11 | Cloudflare says it is "renewing over a hundred million certificates" — every certificate it manages whose chain uses a certificate authority's 256-bit standard-curve key — moving them onto chains that use only P-384 keys, and plans to finish by January 15, 2027. Customers who upload their own certificates must replace any such chain before February 23, 2027.[45](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s45) | Confirmed |
| Dec 14 | The FIDO Alliance, the industry body behind passkeys, says it "sees no compromise to passkey deployments" and that there is "currently no evidence of an immediate break of P-256 cryptography"; it tells consumers to "continue using passkeys wherever they are available" and keep devices, browsers and password managers up to date.[15](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s15) | Confirmed |
| Dec 15 to 17 | Three preprints push the public attack on elliptic-curve discrete logarithms forward three times in three days: Kaiyi Zhang's preprint — which Bruce Schneier reports was developed with an AI model — improved the same day by Guy Zyskind, whose paper reports leading factors at 256 bits falling from 2^151.5 to 2^107.1 for curves with a suitable short Frobenius relation while giving "no end-to-end runtime estimate at 256 bits",[46](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s46) and by Eike Kiltz on arbitrary curves (a co-author of the earlier German-university result). The last preprint itself cautions that "Large hidden constants currently make this attack impractical for NIST P-256 and secp256k1".[47](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s47) Schneier flags the pace; Thomas Ptacek notes that if the constants fell further, "we'd be in 'P-256 and secp256k1 are dead' terrain", but as stated the constant factor "takes the attack off the table".[48](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s48) | Confirmed Inferred |
| Dec 16 to 17 | An Ethereum Foundation researcher, Justin Drake, says a foundation team has found an unpublished and "much more devastating attack" on elliptic-curve cryptography. He named no curve, cost or publication date, and nobody outside the team can check the claim. The one algorithm from the foundation's group described publicly, by Antonio Sanso, is estimated at about 2^391 operations against a 256-bit curve, far more than today's best method needs (about 2^128); it is not confirmed to be the attack Drake meant.[49](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s49) | Reported Speculation |
| Dec 17 | Geomys, a cryptography engineering group, announces Magnolia, a free public post-quantum certificate authority to be operated in Europe, making the compact Merkle Tree Certificates available globally through the standard certificate-issuing protocol. It commits to no availability dates but says it measures time "in days and weeks, not months".[50](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s50) | Confirmed |
| Dec 17 to 19 | Bitcoin developers revise their cryptography-upgrade design again: Pieter Wuille's "Waystone" drops the mechanism that could later have forced spending off the larger curve P-521, and its new output type would accept P-521, the hash-based SHRINCS, or both, each with or without Bitcoin's own 256-bit curve; a competing draft adds P-521 alongside SHRINCS. Wuille writes that Waystone "is not a post-quantum migration"; neither proposal has an activation date.[51](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s51) | Reported |
| Dec 18 | France's cybersecurity agency recommends elliptic curves of at least 384 bits and RSA keys of at least 3,072 bits as a precaution, and says certificate authorities should plan their transition now. It sets no date.[6](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s6) | Confirmed |
| Dec 21 | Anthropic releases new models that send most cryptography research requests to older ones, and says it is working on a framework to disclose cryptographic findings in stages, giving cryptographers and the public access "after a certain period of time". It gives no date.[52](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s52) | Confirmed |
| Dec 30 | Five US agencies name the algorithms to move off first, including P-256 and Ed25519.[1](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s1) NIST marks curves under 384 bits deprecated now and disallowed after December 31, 2027.[3](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s3) | Confirmed |

## 2. Scenarios and probabilities

My reading Every percentage in this section is an estimate made for this page, current as of December 31, 2026. None is a measured or sourced figure. They are meant to be argued with, and they move when the evidence does. The anchors I used are listed at the end of the section.

### What the undisclosed finding turns out to be

One of these will be true. The rows sum to 100%. R1 and K1 are the two best-known 256-bit curves; section 5 explains them.

| Chance | Scenario | What it means for R1 and K1 |  |
| --- | --- | --- | --- |
| 74% was 60% until Dec 30 |  | **All 256-bit curves are weaker by size.** Larger curves hold for now. | No difference in strength. R1 is the bigger job because far more depends on it. |
| 15% was 12% until Dec 19 |  | **A curve weakness that is broader or still improving.** Larger curves are eroded too, or the cost keeps falling fast. | Both hit. Larger-curve stopgaps fail early. |
| 1% was 5% until Dec 30 |  | **A weakness in how R1 and its sister curves were built** that spares K1, with no sign of intent. | R1 worse than K1. |
| 1% |  | **A deliberate backdoor in R1 is demonstrated.** | R1 compromised by design; K1 untouched. |
| 9% was 19% until Dec 30 |  | **Mainly something else,** such as RSA or older methods, or a milder result. Curves were listed as a precaution. | Neither curve is the main story. |

### Milestones

Each row is its own yes-or-no question. The rows do not sum.

| Chance | Milestone |  |
| --- | --- | --- |
| 100% was 65% until Dec 30 |  | The affected algorithm is officially named by March 31, 2027. **Happened December 30, 2026.**[1](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s1) |
| 100% was 85% until Dec 30 |  | It is officially named by the end of 2027. **Happened December 30, 2026.** |
| 50% was 45% until Dec 26 |  | The full method is published by the end of 2027. |
| 40% |  | Someone outside the two US labs announces the same discovery by the end of 2027. |
| 35% |  | A public elliptic-curve challenge of 131 bits or more is solved by the end of 2027. The record is about 117 bits.[53](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s53) |
| 8% |  | A real 256-bit key on R1 or K1 is publicly shown to have been recovered by the end of 2027. |
| 90% was 85% until Dec 14 |  | Chrome's March 15, 2027 cut-off for R1 certificate-authority keys holds or moves earlier. Apple, Microsoft Edge and Firefox have set the same date, Apple's is earlier for the authorities themselves, and Windows will distrust those keys from February 23, 2027.[9](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s9) |

### Worst outcome by the end of 2027, by audience

Within each group the rows sum to 100%. All bars on this page share one 0 to 100 scale.

| Chance | Worst outcome by the end of 2027 |  |
| --- | --- | --- |
| 78% |  | **Routine updates only.** Phones, browsers and apps change algorithms in the background. |
| 21% |  | **Real inconvenience.** An older device or security key has to be replaced, logins re-enrolled, or a site or app breaks during its changeover. |
| 1% |  | **Personal loss traced to this weakness.** I put this at 2 to 3% for someone holding large cryptocurrency balances at addresses whose public keys are visible. |

Individuals: a typical person with a phone, passkeys and online banking

| Chance | Worst outcome by the end of 2027 |  |
| --- | --- | --- |
| 52% was 57% until Dec 30 |  | **Orderly migration.** Cost and effort, no incident. |
| 46% was 41% until Dec 30 |  | **Self-inflicted disruption.** An outage from a certificate or algorithm change, or an older system left stranded. |
| 2% |  | **Compromise traced to this weakness.** I put this at 5 to 8% for high-value targets: certificate authorities, cryptocurrency custodians and holders of widely trusted software-signing keys. |

Institutions: a typical organization that runs web services and signs software

| Chance | Worst outcome by the end of 2027 |  |
| --- | --- | --- |
| 55% was 60% until Dec 30 |  | **Managed acceleration.** Deadlines move forward and no exploitation becomes publicly known. |
| 38% was 33% until Dec 30 |  | **Visible strain.** An identity-card scheme needs emergency reissue, a critical system has to be isolated, or a published deadline is missed. |
| 7% |  | **Exploitation by another state is publicly attributed.** |

Governments: a major national government

One risk cannot be observed from outside. I put at about 20% the chance that at least one state can privately break selected 256-bit keys by the end of 2027. That matters most for traffic already recorded: the NSA warns that adversaries are collecting encrypted data now to decrypt later.17,4

### What these estimates lean on

- **Betting markets.** On December 6, Polymarket gave 57.5% that the finding is confirmed as an elliptic-curve weakness by March 31, 2027; a December 16 reading was 52%.54 It gave 30% that Bitcoin's curve is "broken" by the end of 2027 on December 6, and 36% on December 16, on very thin trading and a loose definition.55 At the December 16 readings I was above the market on the first and below it on the second. Both readings predate the December 30 list; I have not re-read the markets since.
- **History is usually slow.** The SHA-1 hash went from theoretical attack in 2005 to a real collision in 2017.56 MD5 took about four years from full break to a forged certificate.57
- **History is sometimes instant.** A post-quantum candidate, SIKE, was broken outright in 2022 on a single computer in about an hour.58
- **Published math is far from real key sizes.** A preprint posted to the main cryptography archive claims a faster classical method for elliptic-curve discrete logarithms, but it depends on an unconfirmed OpenAI result.59 A news report counts it as the third such claim in a month and says none has shown an advantage at the key sizes in use.60 A newer preprint by a German university group claims a genuinely general faster method, but its authors state the crossover with today's attacks lies "far beyond the group sizes of deployed curves such as NIST P-256, NIST P-521, and Ed25519".41 That line is moving fast, though: in mid-December three preprints improved it three times in three days — one of them developed with an AI model, per Schneier48 — the middle one reporting leading factors at 256 bits falling from 2^151.5 to 2^107.1 for some curves,46 and the newest stating that "Large hidden constants currently make this attack impractical for NIST P-256 and secp256k1" and that "Pollard's rho method remains the most efficient known classical algorithm" at that size.47 The published math is still far from real key sizes, but the gap is being worked on in public, partly with AI, right now.48
- **The public record is far away.** The largest elliptic-curve problem publicly solved is about 117 bits.53
- **Official wording.** "No immediate and widespread threat" (December 2) fits an attack that is real but expensive.14 The December 30 follow-up says "Our assessment has not changed" and asks for more urgency.1
- **A reported price tag.** Anthropic's researchers put a break of elliptic-curve cryptography at "hundreds of millions to billions" for a state, and called it "a real possibility", per the Times. Out of reach of ordinary attackers, within reach of nations.13 A security vendor's analysis, citing cryptographers not involved in the research, puts the starting cost of an attack at about $10 million — an order of magnitude below the reported range, so the cost is not yet settled.61 The Times also reports the labs warned China was likely close to the same discovery.62
- **AI cryptanalysis is moving broadly.** A Shanghai lab with openly downloadable models has published a report describing "several new AI-discovered cryptanalytic attacks", though a review of the report says "none of the targets are standardized, in-use cryptography".12,39
- **Why not higher for a backdoor.** The October finding, and the labs' statement that the weakness lies in the mathematics.8,2

## 3. What each group can do

Most of these steps hold up under every scenario above, because they are the same steps the move to post-quantum cryptography already required. "Post-quantum" means newer methods built on different mathematics; the labs say their findings do not affect them.2

### Individuals

1. **Turn on automatic updates** for your phone, computer and browser. New algorithms arrive through updates.63,4
2. **Plan to replace devices that no longer receive updates.** They cannot be switched to new algorithms. My reading
3. **Keep your passkeys and security keys.** Most use P-256, which is now on the US list to replace. That replacement happens through services and device makers over time; it is not a reason to delete a passkey. Germany's cybersecurity agency also says consumers do not need to act for now.7 Do not go back to texted or app codes; phishing remains the larger everyday risk. Keep two keys enrolled, and expect to re-enroll when services offer a newer algorithm. The FIDO Alliance, the industry body behind passkeys, now says it \"sees no compromise to passkey deployments\" and \"continues to recommend the adoption and use of passkeys\"; its advice to consumers is to \"continue using passkeys wherever they are available\" and keep devices, browsers and password managers up to date.15 One password manager has been creating post-quantum passkeys where a site accepts them since October, and says existing passkeys are safe and will be upgraded without you doing anything.64
4. **For sensitive conversations, use a messaging app that has confirmed post-quantum protection.** Signal and iMessage have it when updated.63
5. **If you hold cryptocurrency, do not rush.** One prominent researcher says holders under $10 million need not act yet, and Solana's foundation says no action is needed today.35,65 Follow your wallet maker's instructions when a migration is announced.
6. **Treat any urgent "move your funds now" or "re-secure your account" message as a likely scam.** My reading

### Institutions

1. **Deal with the three most urgent items now:** DSA, outdated Diffie-Hellman groups such as IKE groups 22, 23 and 24, and pairing-based cryptography. The agencies say to update to approved methods, add other controls that stop exposure, or add layers of protection until you can.1
2. **Plan to be off P-256 and Ed25519 by December 31, 2027** if NIST standards bind you, directly or by contract. Start with high-value systems, long-lived sensitive data, trust and login keys, and anything facing the internet.1,3
3. **List where 256-bit curves are used:** web connections, certificates, server login, software signing, login tokens, devices. Finding such a key does not mean it has been compromised.20,66
4. **Fix key agreement first.** Turn on the hybrid method that pairs an existing curve with a post-quantum one. Where that is unavailable, prefer the larger P-384 curve.20,22
5. **Check certificate chains now; the first hard deadline is February 23, 2027.** Windows will distrust chains containing a certificate authority's 256-bit standard-curve key from that date.9 Chrome, Edge and Firefox will reject them on March 15, 2027, and Chrome warns the date may move earlier. Apple requires those authority keys to stop signing from January 15, 2027. If a large provider manages your certificates, the change may already be underway: Cloudflare says it is reissuing every certificate it manages with such a chain — over a hundred million of them — by January 15, 2027, while customers who upload their own certificates must act themselves.45 Automate renewal so certificates can be swapped quickly.67,22,5
6. **Ask for larger keys by default:** 384-bit curves or 3072-bit RSA, until post-quantum certificates are available. Treat these as a bridge only: NIST now deprecates RSA and the larger curves after December 31, 2028 and plans to disallow them after 2032.3 France's cybersecurity agency now recommends the same minimum sizes, as large as possible, and says to plan certificate-authority changes now because they take a long time.34,6
7. **Plan to re-sign software and firmware,** and make sure verifiers stop accepting the old key. Rotating the key alone is not enough.20,68
8. **Keep keys inside hardware.** Cloud key services and most hardware security modules can switch to a larger key type. Older chips and existing security keys limited to one 256-bit curve need a replacement plan.68
9. **If your site offers passkey login, plan that change too.** OWASP, a security standards body, now treats the 256-bit standard curve as broken for passkeys: it says to stop offering P-256 and EdDSA for new sign-ups wherever a tested replacement exists, and to stop accepting them by December 31, 2027. Offer the post-quantum ML-DSA first, with the larger P-384 curve as a stopgap.69
10. **Test before swapping.** Changing certificates or server keys untested can break clients and automated processes.66
11. **If you run blockchain systems,** list the contracts that verify 256-bit curve signatures, including passkey wallets, and track each network's migration dates.65 My reading

### Governments

1. **Carry out the six NSA actions in order:** inventory, modernize web connections, stand up new certificate roots, replace certificates and signing, update software, and isolate what cannot be upgraded.20
2. **Use larger keys as a bridge,** P-384 or 3072-bit RSA, on the way to the post-quantum methods ML-KEM and ML-DSA.20
3. **Plan to the new dates.** NIST's schedule replaces its earlier 2030 and 2035 dates: curves under 384 bits are disallowed after 2027, and quantum-vulnerable public-key methods are planned to be generally disallowed after 2032.3 Fund and staff the 2027 work first. My reading
4. **Protect long-lived secrets first,** since traffic recorded today can be decrypted later.17,4
5. **Plan reissue of identity credentials.** US federal ID cards allow the 256-bit standard curve, so cards and readers need a path to larger keys.70 My reading
6. **Coordinate with allies.** Early statements from other governments changed no deadline, and the UK kept its 2031 priority date.71,72 France has since advised larger keys as a precaution, without setting a date, and Germany has advised longer keys as an interim step.6,7
7. **Set a disclosure plan.** Defenders outside the briefings, including a major browser maker, are prioritizing without knowing what was found.22 A reported request that labs pause this research is unconfirmed.73 My reading

### Where the experts disagree on the remedy

- **Bigger curves or new mathematics?** One view is that if the attack is the guessed one, moving to 384-bit curves is enough, and a jump to purely post-quantum methods is hasty.26 The other is that larger curves are only a stopgap because "attacks only get better".4
- **New methods alone, or paired with old?** The NSA's own standard specifies post-quantum methods alone. Many cryptographers want a classical method kept alongside in case the newer mathematics also weakens.74,21
- **How fast?** The NSA says immediately and Chrome set a three-month deadline, while the UK kept its existing timetable.17,67,72

## 4. Signals to watch

- **Further CISA and NIST guidance,** reported to be due in the coming days,24 and changes to NIST's status page, which it says it will update as it assesses new research.3
- **Vendors' answers to the 2027 date,** especially for passkeys, phone security chips and security keys that today use P-256.
- **A solved public challenge.** One skeptic notes the labs could prove a practical attack by solving a standing elliptic-curve challenge, and have not.26
- **Chrome's date moving.** Earlier, or widened to websites' own keys, would signal rising concern.67
- **Microsoft's other products and platforms.** Windows distrusts P-256 certificate-authority keys from February 23, 2027, and Microsoft says timelines for its other products are still being evaluated and will follow.9
- **The labs' staged disclosure.** Anthropic says details of its framework are coming.52
- **The Ethereum Foundation's claimed attack.** A paper, a cost estimate or a solved test problem would change its weight.49
- **A second, independent discovery,** especially from outside the United States or from an openly available model.
- **The December 10 House hearing** happened as scheduled. Its witnesses came from industry and policy groups, not the labs or the NSA, and the written testimony I read matched the official line: a narrowed margin of safety, no immediate widespread threat.75,43 Watch for a hearing with lab or agency witnesses.
- **Hardware makers.** Yubico has handed out beta units of a next-generation, post-quantum-ready security key.76 I have found no general-availability date.
- **Passkeys changing algorithm.** A password manager already creates post-quantum passkeys where sites accept them,64 and OWASP has set retirement dates for P-256 passkey logins.69 Watch for Apple's and Google's platforms following, and for sites asking users to re-enroll.

## 5. Background: the two best-known 256-bit curves, R1 and K1

A "curve" here is a fixed set of numbers that software uses to make digital signatures and to agree on secret keys. It is not an encryption scheme. R1 and K1 were published side by side by the same industry group as its two 256-bit options, and were rated equally strong.77,78 The "r" stands for "verifiably random" numbers and the "k" for a Koblitz curve, a type built for speed.77

The difference that matters now is reach. If the weakness depends on curve size, both are affected equally. R1 is far harder to replace because so much more depends on it.

|  | R1 | K1 |
| --- | --- | --- |
| **Other names** | secp256r1, NIST P-256, prime256v1[79](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s79) | secp256k1 |
| **Adopted by** | The US standards agency NIST and the banking standard ANSI X9.62; chosen by the NSA for government use in 2005[77](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s77),[19](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s19) | The industry group SECG only; NIST did not pick it up[77](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s77) |
| **How its numbers were chosen** | From a 160-bit seed supplied by the NSA with no explanation[8](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s8),[77](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s77) | Small fixed constants with no seed; the equation is y² = x³ + 7[77](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s77),[80](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s80) |
| **Rated strength** | 128-bit[77](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s77) | 128-bit[77](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s77),[78](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s78) |
| **US government status** | Deprecated by NIST since December 30, 2026, disallowed after 2027.[3](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s3) The NSA stopped allowing it for national security systems in 2016, requiring the larger P-384, and gave a "higher standard" as its reason[81](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s81),[82](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s82) | Not recommended; allowed only "for blockchain-related applications"[78](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s78) |
| **Main home** | The web, phones, identity cards, passkeys | Bitcoin, Ethereum and similar systems[83](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s83),[84](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s84) |
| **Long-running doubt** | The unexplained seed left room to suspect the NSA had steered the choice[19](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s19) | Fewer choices to steer; one independent review rates it "somewhat rigid" against R1's "manipulatable"[85](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s85) |

### How much runs on R1

The standard for secure web connections makes R1 the one curve every implementation must support.86 Each example below is confirmed from the vendor's or standard's own documentation unless marked.

| Layer | What depends on R1 |
| --- | --- |
| **Device security chips** | Apple's Secure Enclave works only with R1 keys.[87](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s87) Android's StrongBox chip supports R1 as its only curve.[88](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s88) YubiKey security keys use R1 for passkeys and offer it for smart-card functions.[89](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s89) Amazon's and Google's cloud key services support it; Google labels it the recommended choice.[90](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s90),[91](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s91) |
| **Web certificates** | Of 629 million certificates issued in November 2026, 50.8% certify an R1 key for the website, and 27.5% were signed by a certificate authority using an R1 key.[5](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s5) Every public certificate log that Chrome relies on signs with R1.[5](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s5) |
| **Sign-in** | R1 is one of the algorithms the passkey standard tells websites to accept, and the one its phone-attestation examples use.[92](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s92) It is the leading recommended signature type for the login tokens (JWT) that many apps pass around.[93](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s93) |
| **Internet plumbing** | Signing of domain-name records (DNSSEC algorithm 13, mandatory to support).[94](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s94) Remote server login (SSH, a required curve).[95](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s95) Browser push notifications (no alternative allowed).[96](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s96) |
| **Nearby devices** | Bluetooth's secure pairing is built on R1.[97](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s97) The Matter smart-home standard uses it, according to a chip vendor's documentation.[98](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s98) |
| **Government identity** | US federal PIV identity cards may use only RSA or the curves R1 and P-384 for their authentication key.[70](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s70) |
| **Blockchains and smart contracts** | Ethereum added a built-in R1 signature check so contracts can accept signatures from phone chips and passkeys; an earlier version runs on several layer-2 networks.[99](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s99),[100](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s100) Solana has an equivalent.[101](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s101) Sui, Flow, Tezos and Neo accept R1 account keys directly.[102](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s102),[103](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s103),[104](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s104),[105](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s105) Coinbase Smart Wallet and Safe let a passkey own a wallet contract.[106](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s106),[107](https://xanderpico.com/resources/ai-cryptography-watch/index.html#s107) |

**What runs on K1 instead.** Bitcoin's signatures, old and new, and ordinary Ethereum accounts.83,84 Also the Nostr social protocol and the coins a hardware wallet such as Trezor lists under K1, including Ripple and Tron.108,109 Outside cryptocurrency its footprint is small: phone security chips do not offer it, and Amazon describes its K1 key type simply as "commonly used for cryptocurrency".90

**A third family matters too.** Curve25519 is neither R1 nor K1 but is also 256 bits. It has been the default for new SSH keys and is used by Signal.110,111 Its signature form, Ed25519, is named on the December 30 list and in NIST's new dates.1,3

## 6. Limits

- **The central fact is undisclosed.** US agencies have named algorithms to replace. How each is affected, how severely and at what cost is still inference or estimate.
- **Some sources were out of reach.** Paywalled reports from the New York Times, Financial Times and Reuters were not read; the claim that the NSA asked labs to pause research comes second-hand.73 Several social-media posts were read through mirrors or news quotations.
- **Not yet confirmed as R1 users:** Apple Pay, chip payment cards, mobile driving licenses, e-passports, the EU identity wallet, the security chips in PCs, and the EOS, Internet Computer, Hyperledger Fabric and Aptos networks. They are left out of section 5 until sourced.
- **Historical dates** in section 2 come from Wikipedia, not the original papers.
- **Market prices** are a single reading and one market is thinly traded.
- **No cryptographer has reviewed the estimates.**

## Changes to this page

Newest first. When an estimate moves, its row above shows the earlier figure and the reason is given here.

- **December 31, 2026.** Material update. On December 30 five US agencies named the algorithms to move off first because of the labs' findings: DSA, outdated Diffie-Hellman groups and pairing-based cryptography as most urgent, then elliptic curves other than P-384 and P-521, including P-256 and Ed25519.1 The same day NIST marked curves under 384 bits deprecated now and disallowed after December 31, 2027.3 I count the official-naming milestones as met: by March 31, 2027 from 65% to 100%, by the end of 2027 from 85% to 100%. The agencies listed what to replace and did not say how each is affected. I raised "all 256-bit curves are weaker by size" from 60% to 74%, lowered "mainly something else" from 19% to 9% (RSA is absent and the curves are listed), and lowered a flaw specific to how R1 was built from 5% to 1% (Ed25519, built differently, is listed too). Because the cut-off now falls inside 2027, I raised self-inflicted disruption for institutions from 41% to 46% (orderly migration 57% to 52%) and visible strain for governments from 33% to 38% (managed acceleration 60% to 55%). Advice, timeline and signals are updated to match.
- **December 27, 2026.** Material update. France's cybersecurity agency wrote on December 18 that recent announcements and research call confidence in the elliptic-curve discrete logarithm problem into question, and recommended curves of at least 384 bits and RSA keys of at least 3,072 bits as a precaution.6 Germany's agency advises longer keys as an interim step and says consumers need not act for now.7 I missed these in my December 20 review. I raised "all 256-bit curves are weaker by size" from 57% to 60% and lowered "mainly something else" from 22% to 19%. Anthropic says it is preparing to disclose cryptographic findings in stages,52 so I raised official naming by March 31, 2027 from 60% to 65%, naming by the end of 2027 from 80% to 85%, and publication of the full method by the end of 2027 from 45% to 50%. Also added: an Ethereum Foundation researcher's claim of a stronger, unpublished attack, which nobody outside can check,49 and an updated note on security-key makers.76
- **December 20, 2026.** Minor update, two small estimate moves. The public attack line improved a third time in three days: Guy Zyskind's December 16 preprint lowers the leading factors at 256 bits from 2^151.5 to 2^107.1 for curves with a suitable short Frobenius relation, while its own page notes it gives \"no end-to-end runtime estimate at 256 bits\",46 and Bruce Schneier reports that Kaiyi Zhang's preprint was developed with an AI model.48 All three preprints remain impractical at real key sizes on their authors' own statements.47 Because the pace and the AI assistance make the \"still improving\" branch more credible, I moved the \"all 256-bit curves are weaker by size\" reading from 60% to 57% and the \"broader or still improving\" reading from 12% to 15%. Also added: Magnolia, a free post-quantum certificate authority announced for Europe,50 and Bitcoin developers' revised Waystone proposal, which adds the larger curve P-521 and makes the post-quantum backup optional, with no activation date.51
- **December 17, 2026.** Minor update, no estimate changed. The public attack on elliptic-curve discrete logarithms moved twice in two days, by human cryptographers rather than labs: a December 16 preprint by Kaiyi Zhang, improved a day later by Eike Kiltz, a co-author of the earlier German-university result.47 The new preprint states that "Large hidden constants currently make this attack impractical for NIST P-256 and secp256k1" and that Pollard's rho "remains the most efficient known classical algorithm" at that size,47 and Bruce Schneier flagged the pace of the improvement.48 I added this to the timeline and to the limits section: the published math is still far from real key sizes, but the gap is being worked on in public, quickly. No percentage moved — the authors themselves say the attack is not practical today.
- **December 16, 2026.** The FIDO Alliance, the industry body behind passkeys, says it "sees no compromise to passkey deployments" and that there is "currently no evidence of an immediate break of P-256 cryptography"; it tells consumers to "continue using passkeys wherever they are available" and keep devices, browsers and password managers up to date.15 The page's passkey advice previously said I found no official consumer guidance — that guidance now exists, and the advice has been updated to cite it. Let's Encrypt says it is aiming to make its post-quantum Merkle Tree Certificates generally available "in early February 2027", and recommends that tools requesting elliptic-curve certificates default to 384-bit keys.34 No estimates changed. Betting-market anchors were re-read: Polymarket now puts the elliptic-curve-weakness reading at 52% (was 57.5% on December 6) and Bitcoin's curve "broken" by end of 2027 at 36% (was 30%), on very thin trading.54,55
- **December 15, 2026.** Material update. Microsoft's root program says Windows will distrust certificate authorities' 256-bit standard-curve keys from February 23, 2027 — three weeks before the browsers' March 15 date — so I brought the certificate-chain deadline for institutions forward from March 15 to February 23, and noted that Microsoft's other products have no timeline yet.9 Cloudflare says it is reissuing every certificate it manages whose chain uses such a key — "renewing over a hundred million certificates" — onto P-384 chains by January 15, 2027, and tells customers who upload their own certificates to replace any P-256 chain before February 23.45 The Ethereum Foundation says post-quantum security is now "the top priority of everyone at the EF, regardless of role" — "Until Ethereum is post-quantum on Mainnet, the EF is in war mode" — and backs "targeting a release of Hegotá on Mainnet in Q1 2027".42 With Microsoft committing to an earlier date than Chrome's and Cloudflare finishing two months early, I raised the chance that Chrome's March 15, 2027 cut-off holds or moves earlier from 85% to 90%.45,9
- **December 14, 2026.** Minor update, no estimate changed. Added Google's December 10 Android security post: Android "is working to follow similar timelines" to Chrome's March 15, 2027 cut-off for 256-bit standard-curve certificate-authority keys, and Google tells app developers to "strongly consider migrating server keys off ECDSA P-256 as well".44 This is developer guidance from a company already on the record, so no percentage moved and the advice for readers is unchanged.
- **December 12, 2026.** Material update, no estimate changed. OWASP, a security standards body, published a passkey migration schedule that treats the 256-bit standard curve as broken: stop offering P-256 and EdDSA passkeys for new registrations wherever a tested replacement exists, and stop accepting them by December 31, 2027, offering the post-quantum ML-DSA first with P-384 as a stopgap.69 I added this to the institutions advice and the signals to watch. Also noted that 1Password has created post-quantum passkeys where sites accept them since October and tells users existing passkeys need no action.64 No percentage moved: this is guidance built on the official statements, not new evidence about the finding itself.
- **December 11, 2026.** Material update. All four browser root programs have now set dates: Mozilla said on December 10 that Firefox will stop trusting 256-bit certificate-authority keys on March 15, 2027, matching Chrome and Edge, and Apple's root program set the same blocking date while requiring those keys to stop signing from January 15, 2027.5 With the whole browser ecosystem committed, I raised the chance that the March 15 cut-off holds or moves earlier from 80% to 85%. Also added: ten Bitcoin developers published a design that drops Bitcoin's own 256-bit curve (“Confidence in one of these assumptions, secp256k1's ECDLP, seems to be eroding today”)40; a German university preprint claims a general faster method for elliptic-curve discrete logarithms but puts the practical crossover “far beyond” deployed key sizes41; a security vendor's analysis puts an attack's starting cost near $10 million, far below the reported Anthropic range, so the cost is not settled61; and the December 10 House hearing's written testimony matched the official line: a narrowed margin of safety, no immediate widespread threat.43
- **December 10, 2026.** Material update. The Times reports that Anthropic's researchers told a December 9 briefing of top internet companies and government agencies that cracking elliptic-curve cryptography would cost an adversary "like China" "hundreds of millions to billions" of dollars, and that they called an attack "a real possibility", with no quantum computer needed.13 That puts the break within reach of states and out of reach of everyone else, so I raised the leading reading, all 256-bit curves weaker by size, from 55% to 60% (mainly something else down from 27% to 22%), and the chance that a state can privately break selected 256-bit keys by the end of 2027 from 15% to 20%. Also added: Anthropic barred Claude users on December 8 from developing new methods to break widely used cryptography.13 No algorithm is officially named yet, so the friends and family advice is unchanged.
- **December 9, 2026.** Minor update, no estimate changed. Added Bruce Schneier's December 9 assessment that the elliptic-curve attack "isn't practical enough to subvert any real-world security—yet",12 and a December 6 statement by nearly 400 security leaders, including former CISA and US cyber directors, that "we can absolutely handle this, and must be champions of calm".11 Also noted a Shanghai lab's published report of AI-discovered breaks of schemes that are not in standardized use.12,39 These support the current numbers rather than argue with them, so nothing moved.
- **December 8, 2026.** Minor update, no estimate changed. Added a December 7 New York Times report, relayed by Gizmodo, that anonymous sources place the weakness in elliptic-curve cryptography, that no quantum computer is needed, and that Anthropic found it in October and OpenAI in November.23 It is anonymously sourced and unconfirmed, so it adds weight to the leading reading (still 55%) without changing the number.
- **December 7, 2026.** Minor update, no estimate changed. Added Microsoft's December 4 announcement that Edge will also stop trusting 256-bit standard-curve certificate-authority keys on March 15, 2027, matching Chrome.38 Added a note that published elliptic-curve math claims (three preprints) show no advantage at real key sizes.5960 Added the December 10 House hearing to the signals to watch.75 I left the Chrome-date estimate at 80% because Edge's date is the same, not earlier.
- **December 6, 2026.** First version. Facts as of December 6, 2026. All estimates are opening values.

## Sources

1. [ODNI, ONCD, NSA, CISA and NIST: USG Follow-Up Joint Statement on Post-Quantum Cryptography (Dec 30, 2026)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography)
2. [Joint statement from Anthropic and OpenAI on recent advances in cryptography (5 Dec 2026)](https://www.anthropic.com/news/joint-statement-cryptography)
3. [NIST CSRC: Cryptographic Algorithm Transitions (updated Dec 30, 2026)](https://csrc.nist.gov/projects/crypto-transitions)
4. [Filippo Valsorda: What to Make of the NSA Advisory (2 Dec 2026)](https://words.filippo.io/nsa-advisory)
5. [ctlogs.dev: Post-quantum TLS: nine in ten new certificates use P-256 or RSA-2048](https://ctlogs.dev/blog/post-quantum-tls-certificates)
6. [ANSSI: Courbes elliptiques et transition post-quantique (December 18, 2026)](https://cyber.gouv.fr/actualites/courbes-elliptiques-et-transition-post-quantique)
7. [BSI: Auswirkungen fortschrittlicher KI-Modelle auf Kryptografie (December 15, 2026)](https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/2026/KI-Modelle_Kryptografie_261215.html)
8. [Claude reveals ECDSA curve origins (Anthropic, 16 Oct 2026)](https://www.anthropic.com/research/ecdsa-curve-origins)
9. [Microsoft Trusted Root Program: Microsoft to Remove Trust in ECDSA P-256 Root Certificates (2026-12-04)](https://github.com/TrustedRootProgram/Program-Requirements/blob/main/Announcements.md)
10. [Google (Chrome Security Team): Keeping HTTPS Connections Safe in Chrome (3 Dec 2026)](https://blog.google/security/keeping-https-connections-safe-in-chrome)
11. [Cloud Security Alliance: Calm in the Transition to Post-Quantum Cryptography (2026-12-06)](https://cloudsecurityalliance.org/pqc-cisos)
12. [Schneier: AI's cryptography breakthroughs present a danger — and an opportunity (2026-12-09)](https://www.schneier.com/blog/archives/2026/12/ais-cryptography-breakthroughs-present-a-danger-and-an-opportunity.html)
13. [OnchainBeat: Anthropic put elliptic curve attack cost at up to billions, NYT says (Dec 9, 2026)](https://onchainbeat.com/news/2026/12/anthropic-put-elliptic-curve-attack-cost-at-up-to-billions-nyt-says)
14. [ONCD/NSA/CISA Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities (2 Dec 2026)](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)
15. [FIDO Alliance: Why Passkeys Remain Essential as Cryptography Evolves (Dec 14, 2026)](https://fidoalliance.org/why-passkeys-remain-essential-as-cryptography-evolves)
16. [The NIST Elliptic Curves Seeds Bounty Has Been Claimed (Filippo Valsorda, 16 Oct 2026)](https://words.filippo.io/seeds-solved)
17. [NSA press release: NSA Advises Immediate Transition to Post-Quantum Cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation)
18. [Vibe Math Lab: Cryptographers guess the AI discovery is a cube-root attack on elliptic curves (5 Dec 2026)](https://vibemathlab.com/news/cube-root-elliptic-curve-attack-guess-drake-menezes-guillemet-2026-12)
19. [A Riddle Wrapped in an Enigma (Koblitz & Menezes, ePrint 2015/1018, updated 2018)](https://eprint.iacr.org/2015/1018.pdf)
20. [NSA CSA: Immediate Actions to Push Toward Post-Quantum (advisory PDF)](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)
21. [Bruce Schneier: NSA Urging Rapid Transition to Post-Quantum Cryptography (3 Dec 2026, with comments)](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html)
22. [Mozilla: Accelerating our post-quantum transition (3 Dec 2026)](https://blog.mozilla.org/en/mozilla/post-quantum-transition)
23. [Gizmodo: Those weaknesses in cryptography due to AI? Here's where they reportedly are (Dec 8, 2026)](https://gizmodo.com/those-weaknesses-in-cryptography-due-to-ai-heres-where-they-reportedly-are-2000850087)
24. [SiliconANGLE: US agencies name the cryptographic algorithms most at risk from AI lab discoveries (Dec 30, 2026)](https://siliconangle.com/2026/12/30/us-agencies-name-the-cryptographic-algorithms-most-at-risk-from-ai-lab-discoveries)
25. [Jonas Nick on X (via Nitter mirror), 2 Dec 2026, with Adam Back replies](https://www.nitter.gq/n1ckler/status/2128251420768166204)
26. [Neil Madden: Is elliptic curve crypto broken? (4 Dec 2026)](https://neilmadden.blog/2026/12/04/is-elliptic-curve-crypto-broken)
27. [CyberScoop: NIST mulls more aggressive timeline on PQC migration as Google phases out older forms of encryption (4 Dec 2026)](https://cyberscoop.com/nist-post-quantum-encryption-standards-deprecation-timeline)
28. [Crypto Briefing: Benedikt Bünz says rumored elliptic curve attack would cost $12M+ per key](https://cryptobriefing.com/bunz-elliptic-curve-attack-12m-cost)
29. [Charles Guillemet on X (via Nitter mirror), 5 Dec 2026: cost of a 2^(n/3) attack](https://www.nitter.gq/P3b7_/status/2129152247799947571)
30. [Joint statement on transition to post-quantum cryptography (Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, Oracle)](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)
31. [NIST Statement on Implications of Recent Research on Cryptographic Security (3 Dec 2026)](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)
32. [Let's Encrypt: Cryptographic Algorithm Plans and Recommendations (3 Dec 2026)](https://letsencrypt.org/2026/12/03/crypto-algorithms.html)
33. [Cloudflare: Cloudflare will be fully post-quantum in 2027](https://blog.cloudflare.com/project-quantum-leap)
34. [Let's Encrypt: Cryptographic Algorithm Plans and Recommendations (Dec 3, 2026)](https://letsencrypt.org/2026/12/03/crypto-algorithms)
35. [Unchained: Justin Drake Says AI Found an Improved Attack on Bitcoin's Cryptography, but Do Not Panic (3 Dec 2026)](https://unchainedcrypto.com/justin-drake-says-ai-found-an-attack-on-bitcoins-curve-tells-binance-to-migrate-asap)
36. [Crypto Briefing: Crypto sheds up to $200 billion as AI encryption fears rattle markets (6 Dec 2026)](https://cryptobriefing.com/crypto-200-billion-rout-ai-encryption-fears)
37. [Unchained: Pieter Wuille and Eight Other Bitcoin Developers Plan Quantum-Safe Signature Drafts by January (4 Dec 2026)](https://unchainedcrypto.com/pieter-wuille-and-eight-other-bitcoin-developers-plan-quantum-safe-signature-drafts-by-january)
38. [Microsoft Edge team: Post-quantum certificate changes coming to Microsoft Edge (Dec 4, 2026)](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge)
39. [XiaoHu.ai: MiniMax M4 technical report — cryptography and cyber capabilities (2026-12-04)](https://xiaohu.ai/en/article/minimax-m4-tech-report)
40. [The Block: Bitcoin developers detail post-quantum upgrade (2026-12-08)](https://www.theblock.co/news/ecosystems/2026-12-08-bitcoin-developers-post-quantum-upgrade-proposal-451186)
41. [IACR ePrint 2026/3187: A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm (2026-12-09)](https://eprint.iacr.org/2026/3187)
42. [Ethereum Foundation: PQAI #2: Cryptographic War Mode (2026-12-08)](https://blog.ethereum.org/2026/12/08/pqai-2)
43. [US House: Written testimony of Stacy O'Mara, Armadin (2026-12-10)](https://www.congress.gov/119/meeting/house/119613/witnesses/HHRG-119-HM08-Wstate-OMaraS-20261210.pdf)
44. [Google: Post-quantum security on Android: From hardware to applications (2026-12-10)](https://blog.google/security/post-quantum-security-on-android)
45. [Cloudflare: Ahead of the deadline: how Cloudflare is upgrading your domain's cryptography (2026-12-11)](https://blog.cloudflare.com/pq-your-domain)
46. [Guy Zyskind: Improved Constants for Elliptic Curve Discrete Logarithms (Dec 16, 2026 preprint page)](https://github.com/guyz/papers/tree/main/2026/ecdlp)
47. [Eike Kiltz: Elliptic Curve Discrete Logarithms in L[1/2,2] Time (Dec 2026 preprint)](https://hexagonmath.org/pdf/2612.03048v1)
48. [Schneier on Security: New Cryptanalytic Results Against ECC (Dec 17, 2026)](https://www.schneier.com/blog/archives/2026/12/new-cryptanalytic-results-against-ecc.html)
49. [PostQuantum: An Ethereum Foundation researcher claims an unpublished attack on elliptic curves (December 16, updated December 22, 2026)](https://postquantum.com/security-pqc/ethereum-foundation-ecc-attack-bn254)
50. [Magnolia: a free post-quantum CA operated in Europe (Dec 17, 2026)](https://blog.magnolia-ca.eu/hello)
51. [PQ Tracker: Bitcoin Waystone and Hashstone proposals (Dec 19, 2026)](https://pqtracker.xyz/updates/btc-waystone-hashstone-2026-12-19)
52. [Anthropic: Claude Opus 5.6 and Claude Sonnet 5.6 (December 21, 2026)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
53. [Wikipedia: Discrete logarithm records](https://en.wikipedia.org/wiki/Discrete_logarithm_records)
54. [Polymarket (API read): Cloudflare CEO's encryption warning: what was found?](https://gamma-api.polymarket.com/events?slug=cloudflare-ceos-encryption-warning-what-was-found)
55. [Polymarket (API read): secp256k1 broken by...?](https://gamma-api.polymarket.com/events?slug=secp256k1-broken-by)
56. [Wikipedia: SHA-1](https://en.wikipedia.org/wiki/SHA-1)
57. [Wikipedia: MD5](https://en.wikipedia.org/wiki/MD5)
58. [Wikipedia: Supersingular isogeny key exchange](https://en.wikipedia.org/wiki/Supersingular_isogeny_key_exchange)
59. [IACR ePrint 2026/3020: A Deterministic Subexponential-time Algorithm for the Discrete Logarithm Problem (Nov 2026)](https://eprint.iacr.org/2026/3020)
60. [PostQuantum.com: Zhejiang Researchers Add a Third Subexponential ECDLP Claim (Dec 2026)](https://postquantum.com/security-pqc/subexponential-ecdlp-attacks)
61. [AIERA Blog: Anthropic Estimates AI Attack on ECC Could Cost Billions (2026-12-10)](https://aiera.blog/nyt-anthropic-ecc-attack-billions-china-close)
62. [AI Weekly: Anthropic: China Likely Near ECC Weakness, Crack Costs Billions (2026-12-09)](https://aiweekly.co/alerts/anthropic-china-likely-near-ecc-weakness-crack-costs-billions)
63. [EFF: What This Week's Cryptography News Means for You](https://www.eff.org/deeplinks/2026/12/what-weeks-cryptography-news-means-you)
64. [1Password launches post-quantum safe passkeys (2026-10-20)](https://1password.com/blog/post-quantum-passkeys)
65. [Solana Foundation: Solana Is Going Post-Quantum: Lands on Mainnet by March 2027](https://solana.com/news/solana-is-going-post-quantum)
66. [Sophos: AI and cryptography: What we know, what we don't, and what to do next](https://www.sophos.com/en-us/blog/ai-and-cryptography-what-we-know-what-to-do)
67. [Chrome Root Program: Chrome will soon block certificate chains that include P-256 CA keys](https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o)
68. [Viktor Petersson: Are Your Hardware Keys Still Safe? Steelmanning the NSA Panic](https://vpetersson.com/2026/12/05/are-your-hardware-keys-still-safe)
69. [OWASP: Passkey Security Cheat Sheet (Retire P-256 and EdDSA credentials; fetched 2026-12-12)](https://cheatsheetseries.owasp.org/cheatsheets/Passkey_Security_Cheat_Sheet.html)
70. [NIST SP 800-78-5: Cryptographic Algorithms and Key Sizes for PIV](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-78-5.pdf)
71. [PostQuantum.com: Is P-256 Broken? What I'm Hearing and What to Do](https://postquantum.com/post-quantum/is-p256-broken)
72. [NCSC advises urgent action on migration to post-quantum cryptography](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography)
73. [heise online: NSA asked OpenAI and Anthropic to pause AI cryptography research (4 Dec 2026)](https://www.heise.de/en/news/NSA-asked-OpenAI-and-Anthropic-to-pause-AI-cryptography-research-11548799.html)
74. [CIQ: What the NSA advisory and the industry joint statement mean for Enterprise Linux](https://ciq.com/blog/nsa-advisory-joint-statement-enterprise-linux)
75. [House Homeland Security Committee: hearing notice, Not If, But When (Dec 10, 2026)](https://homeland.house.gov/hearing/not-if-but-when-frontier-ai-encryption-risks-and-americas-readiness-for-a-major-incident)
76. [Yubico: Blog index (read December 27, 2026)](https://www.yubico.com/blog)
77. [SEC 2: Recommended Elliptic Curve Domain Parameters, v2.0 (SECG / Certicom)](https://www.secg.org/sec2-v2.pdf)
78. [NIST SP 800-186: Elliptic Curve Domain Parameters (Feb 2023)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-186.pdf)
79. [Announcing the $12k NIST Elliptic Curves Seeds Bounty (Filippo Valsorda, 5 Oct 2023)](https://words.filippo.io/seeds-bounty)
80. [Secp256k1 - Bitcoin Wiki](https://en.bitcoin.it/wiki/Secp256k1)
81. [FIPS 186-5 Digital Signature Standard (Feb 2023)](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.186-5.pdf)
82. [NSA: Commercial National Security Algorithm Suite and Quantum Computing FAQ (Jan 2016; FOIA mirror copy)](https://nist.pqcrypto.org/foia/20230619/CNSA-Suite-and-Quantum-Computing-FAQ.pdf)
83. [BIP 340: Schnorr Signatures for secp256k1](https://raw.githubusercontent.com/bitcoin/bips/master/bip-0340.mediawiki)
84. [RIP-7212: Precompile for secp256r1 Curve Support](https://raw.githubusercontent.com/ethereum/RIPs/master/RIPS/rip-7212.md)
85. [SafeCurves: Rigidity (Bernstein & Lange)](https://safecurves.cr.yp.to/rigid.html)
86. [RFC 8446: TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.txt)
87. [Protecting keys with the Secure Enclave (Apple Developer Documentation)](https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave)
88. [Android Keystore system (Android Developers)](https://developer.android.com/privacy-and-security/keystore)
89. [YubiKey Technical Manual: Protocols and Applications](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-apps.html)
90. [AWS KMS key spec reference](https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html)
91. [Google Cloud KMS: Key purposes and algorithms](https://cloud.google.com/kms/docs/algorithms)
92. [W3C Web Authentication Level 3](https://www.w3.org/TR/webauthn-3)
93. [RFC 7518: JSON Web Algorithms](https://www.rfc-editor.org/rfc/rfc7518.txt)
94. [RFC 8624: Algorithm Implementation Requirements and Usage Guidance for DNSSEC](https://www.rfc-editor.org/rfc/rfc8624.txt)
95. [RFC 5656: Elliptic Curve Algorithm Integration in SSH](https://www.rfc-editor.org/rfc/rfc5656.txt)
96. [RFC 8292: VAPID for Web Push](https://www.rfc-editor.org/rfc/rfc8292.txt)
97. [Bluetooth Core 5.4, Vol 3 Part H: Security Manager Specification](https://bluetooth.com/wp-content/uploads/Files/Specification/HTML/Core-54/out/en/host/security-manager-specification.html)
98. [Silicon Labs: Matter Security](https://docs.silabs.com/matter/latest/matter-fundamentals-security)
99. [EIP-7951: Precompile for secp256r1 Curve Support](https://raw.githubusercontent.com/ethereum/EIPs/master/EIPS/eip-7951.md)
100. [Ethereum Foundation Blog: Fusaka Mainnet Announcement](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement)
101. [SIMD-0075: Precompile for verifying secp256r1 sig. (Solana)](https://raw.githubusercontent.com/solana-foundation/solana-improvement-documents/main/proposals/0075-precompile-for-secp256r1-sigverify.md)
102. [Sui Documentation: Signatures](https://docs.sui.io/concepts/cryptography/transaction-auth/signatures)
103. [Flow Developer Portal: Accounts](https://developers.flow.com/build/cadence/basics/accounts)
104. [Octez documentation: Accounts and addresses (Tezos)](https://octez.tezos.com/docs/alpha/accounts.html)
105. [Neo Documentation: Encryption algorithm](https://docs.neo.org/docs/n3/foundation/Cryptography/encryption_algorithm)
106. [GitHub: coinbase/smart-wallet](https://github.com/coinbase/smart-wallet)
107. [Safe Docs: Safe and Passkeys](https://docs.safe.global/advanced/passkeys/passkeys-safe)
108. [Nostr NIP-01: Basic protocol flow description](https://raw.githubusercontent.com/nostr-protocol/nips/master/01.md)
109. [Trezor Firmware docs: Coins' BIP-44 Paths](https://docs.trezor.io/trezor-firmware/misc/coins-bip44-paths.html)
110. [OpenSSH 9.5 release notes](https://www.openssh.com/txt/release-9.5)
111. [Signal: The X3DH Key Agreement Protocol](https://signal.org/docs/specifications/x3dh)

Researched and written with AI assistance. Estimates are working estimates by the research team, not forecasts from a model or market, and they are revised as evidence arrives. Quotes were checked against the pages cited. Research and commentary, not security, legal or investment advice for your situation. To save a copy, print this page to PDF.

---

## About this page

- Cite as: Alex Pico. “AI found a weakness in everyday cryptography. Which one, and what now?.” xanderpico.com, published December 6, 2026. https://xanderpico.com/resources/ai-cryptography-watch/index.html
- Tables as CSV: https://xanderpico.com/resources/ai-cryptography-watch/data/table-1.csv, https://xanderpico.com/resources/ai-cryptography-watch/data/table-2.csv, https://xanderpico.com/resources/ai-cryptography-watch/data/table-3.csv, https://xanderpico.com/resources/ai-cryptography-watch/data/table-4.csv, https://xanderpico.com/resources/ai-cryptography-watch/data/table-5.csv, https://xanderpico.com/resources/ai-cryptography-watch/data/table-6.csv, https://xanderpico.com/resources/ai-cryptography-watch/data/table-7.csv, https://xanderpico.com/resources/ai-cryptography-watch/data/table-8.csv
- Thread: [Passwords in the Age of AI](https://xanderpico.com/threads/passwords-in-the-age-of-ai.md)
- Previous in this thread: [Passwords in the Age of AI: a friends and family guide](https://xanderpico.com/resources/cybersafe/index.md)
- Updates for this thread: https://xanderpico.com/feeds/passwords-in-the-age-of-ai.xml
- Site index: https://xanderpico.com/llms.txt · connections between threads: https://xanderpico.com/site.json
