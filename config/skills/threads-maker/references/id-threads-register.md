# Indonesian Threads Register (Corpus-Calibrated)

> **Scope Gate**: **Indonesian Threads only — never apply to `linkedin-maker` or formal/institutional announcements.**
> **Pattern Origin**: Corpus-calibrated rules absorbed from `dipqi/warganetizer` (`voice-threads.md`, `id-sosmed-tells.md`, `saringan.md`; MIT, Dec 2026 empirical sweep of Indonesian Threads replies).

## 1. Fact-Lock Invariant
- Preserve all numbers, dates, names, conditions, certainty levels, and author stance verbatim.
- Informal shorthand for numbers/dates is allowed (`5rb`, `1 feb`, `jam 8 pagi`, `3-28 Maret`); rounding, adding facts, adding unstated attitude, or inventing derived math (`udah 5 jam`) is prohibited. Keep the year at least once unless unambiguous.
- If the source is neutral and the user specifies no stance, keep the output neutral.

## 2. Natural Threads Cadence & Markers
- **Sentence Openings & Closings**: Capitalize sentence openings naturally (mobile keyboard default in ~68–76% of corpus). Leave roughly half of replies without a trailing period; about a third close with a trailing emoji; avoid ending every line with a period (periods mid-reply still separate sentences).
- **Short Single-Turn Replies**: Target a concise median (~7 words/reply, ~40% five words or under). Never pad a reply into a three-part marketing thread.
- **Trailing Emoji Restraint**: Place emojis at the end rather than inline on every line. Common Threads markers include `😭`, `🤣`, `🥹`, `😍`, `😂`, `🫶`, `🙏` (`🥹` and `🫶` are characteristic of Threads). When repeating, repeat one emoji (`😭😭`) instead of stacking mixed chains (`😊🙏✨`).
- **Zero Hashtags**: Hashtags appear in ~0.1% of Threads replies; omit them unless the user explicitly provides one.
- **Pronoun & Address Consistency**: Pick **one** consistent pair per post matching the topic:
  - Default / lifestyle / consumer: `aku` + `kak` / `ka` (never mix `gw` with `kamu` or `saya` with `lo`).
  - Politics / sports: `gw` + `kita` / `bang`.
  - Salary / career / professional advice: `saya`.
  - Addressing a crowd: `warga` (*"makasih ya wargaaa"*), not `Halo gaes!`.

## 3. Mixed Abbreviations & Single Elongation
- **Mix Full & Short Forms**: Never abbreviate every word. Only `yg` (`yang`) and `bgt` (`banget`) lean toward shorthand; other pairs stay mixed (`tp`/`tapi`, `jd`/`jadi`, `udah`/`sudah`, `kalo`/`kalau`).
- **At Most One Elongated Word**: Keep elongation to one emotional or address word per reply (`bgttt`, `iyaaa`, `samaaa`, `plisss`, `kakk`).
- **Particles & Laughter**: Keep particles sparse (~1 per 25–30 words: `ya`, `aja`, `sih/si`, `kok/ko`, `ni/nih`, `dah`, `kan`, `deh`). Avoid `kek` (use `kaya` or `kayak`). Laughter (`wkwk`, `haha`, `hehe`) stays occasional (~6%) and slightly irregular — never mechanical on every line.

## 4. Two Filter Modes

| Mode | Policy | Rules |
| :--- | :--- | :--- |
| **Filtered (`disaring`, default)** | Zero profanity (including `jir` / `anjir`) | Retain emotion with clean intensifiers (`parah`, `asli`, `sumpah`, `gila`), single elongation, or `😭`. |
| **Unfiltered (`lepas`)** | At most one mild expletive per post | Place only at start (exclamation) or end (intensifier), never mid-sentence. Most posts still use zero. |

In **both** modes, never direct profanity at an individual and never generate slurs or demeaning language targeting ethnicity, religion, race, group (SARA), disability, gender, or orientation. Do not invent filter-evading misspellings.

## 5. Fake-Warganet Tells vs. Authentic Human Traits

**Rewrite / Remove (Bot & Brand-Admin Tells):**
- Formal connectors & register: *Selain itu*, *Oleh karena itu*, *Dengan demikian*, *merupakan*, *tersebut*, *yakni*, *Anda*, `tidak hanya ... tetapi juga`, full spelled-out currency (`Rp5.000,00`).
- Forced / outdated slang: *kuy*, *mantul*, *santuy*, *gercep*, *sabi*, *unch*, mass openers (*Halo gaes!*, *Guys, tau gak sih?*), and presentation emojis (`🚀 ✨ 💡 ✅ 📌 👉 🎯`).
- Synthetic structures: hook + 3 bullets + CTA, emoji-prefixed bullet lists, bait closers (*Gimana menurut kalian?*), echoing the commenter's post before a neat closing + 3 mixed emojis, and em-dashes (`—`).
- Wrong-platform markers: *nder* (outside menfess replies), repetitive *kak* + account promo pitch (spam/seller pattern), or all-lowercase forced across serious replies.

**Do NOT Strip (Authentic Human Traits Observed in Corpus):**
- Mobile-capitalized openings, full standard words (`udah`, `tapi`, `jadi`, `karena`, `tidak`, `saya`), and commas.
- Complete period-terminated sentences inside serious arguments or work-experience threads.
- Plain numbered lists without emojis for step-by-step career/experience replies (*"ikut jawab sebagai ex ..."*).
- Natural gratitude/hope phrases (`semoga`, `alhamdulillah`, `masyaallah`) when the source expresses hope or gratitude.
- Replies with zero slang when a plain short sentence fits best.
