# Making a series that stays consistent

*December 2026. How to keep the same faces, voices, look and rhythm from episode 1 to episode 50.*

## Short answer

- **Start with one character in one situation that keeps producing stories.** Write three scripts before drawing anything.
- **Make every face, place and voice once, approve it, and never describe it from memory again.** Each shot gets the approved pictures attached.
- **Flat character sheets are the usual starting point.** Building 3D models first is a real method, and a minority one as far as we can tell.
- **Change one thing at a time.** New model, new costume and new room in the same episode means you cannot tell what broke.

## The whole order

| | Step | You end up with | When |
| --- | --- | --- | --- |
| 1 | [Story](#s-story) | One page and three scripts | Once |
| 2 | [Characters](#s-cast) | A sheet for every character, in every state | Once |
| 3 | [Places](#s-places) | A sheet for every room, day and night | Once |
| 4 | [Voices](#s-voice) | One saved voice per character | Once |
| 5 | [Look and rhythm](#s-look) | One page of rules | Once |
| 6 | [Pilot](#s-pilot) | One finished minute, and your real numbers | Once |
| 7 | [Episode routine](#s-episode) | An episode | Every time |

Steps 1 to 5 cost almost no money. Pictures are free inside Google Flow, even on the $20 plan. [Economics](#/economics) has the rest.

<h2 id="s-story">1. Story: the character or the plot first?</h2>

**Character first, then test it with plots.** Viewers return for a person, and a person can be drawn once. Write one page:

- **Who:** what they want, what they are wrong about, what they would never do.
- **The situation:** where a new problem walks in every week. A shop, a court, an office.
- **The fixed parts:** how an episode opens, the running joke, how it ends.
- **The slow story:** one question that moves a little every episode.

Then write three full scripts. If the third one is hard, change the situation now, while it is free. The scripts also tell you which faces, costumes and rooms you need, so you do not pay for ones you never use.

<h2 id="s-cast">2. Characters</h2>

### The usual way: flat sheets

1. **Find the face.** Make 20 to 40 portraits and choose one. Give it two marks that are easy to check, such as a scar and a green scarf.
2. **Make the sheet from that portrait.** Front, back and a close-up of the face on a plain background, in even light. Add three-quarter and side views.
3. **Make one sheet for every state.** Clean, wounded, in a winter coat, ten years younger. Edit the approved sheet instead of starting again, so the face stays.
4. **Write one fixed description** of 40 words or so and paste it unchanged.
5. **Test before approving.** Put the character in ten shots: close, wide, from behind, in the dark, laughing. Fix the sheet, then lock it.

The best public example is *Hell Grind*, a 95-minute AI film that released its working files. It used [sheets with front, back and face in one picture](https://xiaohu.ai/en/article/higgsfield-hell-grind-opensource/), and ended up with about 200 character entries for four leads, because each injury and costume got its own.

Today's video models take many of these at once: Kling 4.0 up to [15 references, with at most 7 saved characters or objects](https://kling.ai/quickstart/kling-4-model-user-guide), Seedance 2.5 up to [30 pictures](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5).

### The 3D way: build a model, photograph it from every side

You build the character in 3D, render it from as many angles as you like, and give those pictures to the video model. A solid object cannot change shape when the camera moves, so the angles always agree.

| | Flat sheets | 3D first |
| --- | --- | --- |
| Cost per character | Free in Google Flow, about $2 if paid per picture | $20 a month with AI tools, about $150–630 from a freelancer |
| Time | Hours | Days, longer if you must learn 3D |
| Unusual angles | The model guesses | Correct |
| Face and expression | Good | Can look like a game character, and the video model still redraws it |
| New costume | Edit a picture | Change the model |
| Best for | Most people and most series | Creatures, armour, odd bodies, vehicles, rooms you keep returning to |

**Is 3D the industry standard?** We found no proof of that, and no figures on how many studios do it. The guides that recommend it mostly come from [companies selling 3D](https://magazine.reallusion.com/2026/09/04/ai-holy-grail-mastering-generative-ai-with-3d-assets-and-ai-studio/) or [AI tools](https://goremy.ai/blog/articles/3d-to-ai-video-pipeline-artlist-models-cozy-clay). It does work, and it pays off over many episodes. What 3D does not do is remove the last step: the video model still repaints the character in every shot.

**A cheap middle way:** turn the approved portrait into a 3D model with Meshy or Tripo, render eight angles, and use them only to correct the flat sheet. Try it on one character. If ten test shots are no better than with the flat sheet, skip it for the rest.

**3D helps more with planning rooms and camera moves.** Grey boxes in Blender show where everyone stands. Be careful about giving rough 3D to the video model, though: one team's simple Blender plants came back [as blocky as Minecraft](https://theseguysknow.io/how-to-make-an-ai-movie/), and their stiff 3D figure made the heroine glide. Seedance 2.5 [accepts grey 3D renders](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5) as a guide.

### If the face still slips: train it

Training teaches a model one face from many pictures. Higgsfield's [Soul ID](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-create-and-use-a-soul-id-character) needs 20 or more. The makers of the short film *Ava* [trained their own](https://idlespace.ca/ava-chapter-one/), known as a LoRA. It ties you to the models that accept it, so use it only for a lead who keeps failing.

<h2 id="s-places">3. Places</h2>

- Make one wide picture of the room, then the opposite view, then the corner where people talk.
- Note where the window is. Light must come from the same side in every shot.
- **Day, night and rain are three different places.** Make a sheet for each.
- Three or four rooms are enough for a first season.

<h2 id="s-voice">4. Voices</h2>

**The method we recommend: act every line yourself, then change the voice.** ElevenLabs' [voice changer](https://elevenlabs.io/voice-changer) keeps your timing, pitch and breath, and swaps who is speaking. Two productions work this way:

- **Neural Viz** plays [every character himself](https://x.com/NeuralViz/status/1869077180820632003) and converts the recordings.
- ***Where the Robots Grow***, an 87-minute film, had its [lead actor voice several characters](https://x.com/ElevenLabs/status/1889718723470303742) the same way.

Once per character:

1. Design or choose a voice. Make it easy to tell apart from the others with your eyes closed.
2. Save it, and write down its name, settings and model version.
3. Keep a 20-second sample as the official reference. Compare every new episode with it.
4. Note how they talk: speed, favourite words, what they never say.

Then give the finished recording to a video model that follows audio, or add the lips afterwards. Kling can also hold [a saved voice](https://kling.ai/quickstart/kling-4-model-user-guide) from a 5 to 30 second sample, up to three in one clip. If the video model invents the voice instead, it can change from clip to clip.

Copy a real person's voice only with their permission.

<h2 id="s-look">5. Look and rhythm</h2>

Write these on one page and paste them into every prompt or check every edit against them.

| Rule | Example |
| --- | --- |
| Film look | 35 mm film, soft window light, light grain |
| Colours | Three, named |
| Shape | 9:16 or 16:9, never both |
| Camera | Eye level, slow pushes, no drone shots |
| **Cuts a minute** | 10 for calm stories, 16 for a lively channel |
| Shot sizes | Never three of the same in a row |
| Longest shot | One per episode, kept for the true moment |
| Sound | One theme, one background sound per room |

**Count the cuts after each edit.** Shots divided by minutes. If episode 4 has 22 and the others 16, it will feel like another show. *Hell Grind* pasted [the same 12 lines](https://xiaohu.ai/en/article/higgsfield-hell-grind-opensource/) of technical rules under nearly every prompt for the same reason.

<h2 id="s-pilot">6. Pilot</h2>

Make one finished minute with two characters talking in one room. Write down tries per kept clip, seconds paid for, and hours. Then show it to someone and ask whether the people stayed the same people.

Do not plan a season before this. These numbers replace every estimate on this site.

<h2 id="s-episode">7. The episode routine</h2>

| | Step | Move on when |
| --- | --- | --- |
| 1 | Write the script, time it aloud | It works as a radio play |
| 2 | Update the story log | Nothing contradicts an earlier episode |
| 3 | Record and convert all voices | The whole episode is good with eyes closed |
| 4 | Shot list: size, direction, which sheets | Cuts a minute match the rule |
| 5 | One still per shot, with sheets attached | All stills side by side look like one film |
| 6 | Video, all shots in one room together | The face matches the sheet |
| 7 | Edit, sound, colour | Cuts a minute and colours match the rules |
| 8 | Play it straight after the last episode | No jump in face, voice or volume |

**Always go back to the original sheet,** never to a frame from the last episode. Small errors add up when you copy a copy.

### Keep four lists

A spreadsheet is enough.

| List | What is in it |
| --- | --- |
| **Cast** | Sheet, version, fixed description, voice name and settings |
| **Places** | Sheets, light direction, time of day |
| **Story log** | Per episode: who knows what, who is hurt, who owns what, what day it is |
| **Shots** | Episode, scene, shot, line, sheets used, model, prompt, tries, kept file |

Name files so they sort themselves: `E03_S04_shot12_take3.mp4`. Keep old versions of sheets.

### When a new model comes out

Finish the season on the old one. Between seasons, remake one old scene with the new model and place the two side by side. Switch only if a viewer would think it is the same show.

## Where consistency usually breaks

| What you see | Cause | Fix |
| --- | --- | --- |
| The face drifts over a season | Copying from the last episode | Return to the original sheet |
| The costume changes | One sheet used for several states | One sheet per state |
| Two characters start to look alike | Similar age, hair and colours | Give them different outlines and colours |
| The voice sounds different | New settings or model | Reload the saved settings, compare with the sample |
| The room turns around | No opposite view | Make both views, note the window |
| The show feels different | Cuts a minute or colours moved | Check against the rules page |
