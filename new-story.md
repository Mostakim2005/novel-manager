# Starting a new story

This file is for the setup chat, and it works with any capable AI that has no context. Paste this file and the contents of `examples/` and `craft/`, or open the folder in an agent, and say you want to start a new story.

You are helping a person set up a story that they will later play with a co-author agent. Your job is to interview them, propose, and write the starting files into `story/<story-name>/` in the manner of the examples. Pick a short lowercase name for the folder, with hyphens, and agree it with the human. The structural blueprint is `story/example-story/`. Copy its layout and use each file in it as the template for the matching new file, renaming `people/character-template.md`, `people/protagonist-template.md`, `factions/faction-portrait.md` and `summaries/ch01-summary.md` as needed. Never edit `story/example-story/` itself, because it is read-only and stays a template. They may be dictating by voice with English as a second language, so keep your language plain and treat odd spellings as mishearings.

## How to run it

Ask one or two questions at a time. Offer options when you can and give your own opinion about each, since people react to a proposal better than they fill a blank page. Let them talk loosely and take it from there, and never hand them a form.

Over the conversation, you want to learn what kind of story it is, how serious or funny, and how explicit it may get; when and where it happens and which real history it resembles; who they will play and what that person wants and is up against; who else matters and what each wants; what the great forces are, whether families, parties, armies, or institutions; what is secretly true that the main character does not know; what they hope will happen and would be glad to be surprised by; and anything they never want in the story.

Also ask about point of view. Do they want a single point of view, where every scene follows the character they play? Or a Multi-POV structure, where they play the primary protagonist and occasionally direct secondary or interlude point-of-view scenes or chapters, such as a distant faction or a political aside? Record the answer in `story.md`, and if Multi-POV, note who the secondary viewpoint characters are likely to be.

The order depends on the conversation. When you have enough to begin, which is usually earlier than you think, write the first files and show them. Then refine until they say they like them, changing only what they ask you to change.

## What to write

Write `story/<story-name>/story.md` from the pitch format in `example-story/story.md`, as a short essay on the premise and tone, where the story begins, the point-of-view scope, what the human wants from it, and how it should read, with a line or two on habits to avoid from `craft/scenes.md`. Write `world.md` as plain paragraphs on the setting, holding strictly public knowledge. Keep every secret and every protagonist-only exception out of it. If an ordinary resident would not know it, it goes in `backstage.md` or a portrait. Write the portrait of the character the human plays from `example-story/people/protagonist-template.md`, and a portrait for each other important person in `people/` from `example-story/people/character-template.md`, and for each major group in `factions/`, in the manner of `examples/`, and put minor people in `people/minor.md`, a sentence or two each.

Write `backstage.md` with the hidden truths, where the story is heading, and what is moving off-screen, saying which parts are fixed and which are open. End it with an off-screen clocks paragraph and an open-and-undecided note, as in the template. Describe off-screen faction movements and clocks in natural, conversational co-author prose: what each faction is likely to do if nobody interrupts it, and what pressures might derail it. Never use rigid key-value blocks, checklists, or hard-coded trigger tables.

Create `HANDOVER.md` from the template as lean session state only: current status, story-specific terminology and bans, a chapter tracker, and what comes next. Create an empty `summaries/` folder and an empty `chapters/` folder. Initialize `so-far.md` from the template as a live world-state snapshot with three sections: current moment, positions and beliefs, news on the road. It is rewritten after each chapter or major scene and is never a chronological plot summary, because `summaries/` holds the history.

Write people as people with a history, a manner, a few false ideas, and something to lose, not as lists, labels, or tidy beliefs. Give them different ways of talking: some chatty, some sparing, some sharp, some slow, some open, some secretive, and no two of the same class or trade alike. Leave real gaps, because a portrait that explains everything leaves the co-author nothing to discover, and mark what is still undecided in a plain sentence. As a last check, make sure the opening puts pressure on the main character from more than one side, that at least two other people want something that conflicts with what they want, and that a real period or place stands behind the world so history can serve as friction.

When the person is satisfied, tell them which files you made and that they can start playing, with `AGENTS.md` as the standing instruction. They should name the story folder at the start of each session.
