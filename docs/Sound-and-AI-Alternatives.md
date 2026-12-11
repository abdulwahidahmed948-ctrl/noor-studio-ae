# Sound, speech and AI alternatives

NOOR STUDIO ships **no** music, sound effects, speech model or paid AI service.
The original KADER music and SFX assets are proprietary and are not
redistributed. This document records the legal alternatives and optional
integrations so the missing asset categories are addressed explicitly.

## Music and sound effects

| Source | Licence | Notes |
|---|---|---|
| YouTube Audio Library | YouTube's free music/SFX terms | Check the licence shown for each track |
| Pixabay Audio | Pixabay Content Licence | Free for commercial use in most cases; no attribution required |
| Freesound | CC0 or CC-BY per sound | Filter by CC0 for no-attribution use |
| Free Music Archive | Per-track Creative Commons | Check the individual track licence |
| Adobe Audition / Premiere | Included with an Adobe subscription | Essential Sound, ducking and stem export |

The panel's **Music and SFX sources** tool lists these options. Import the chosen
audio into the After Effects project and use **Music ducking** for edit-based
level automation.

## Speech-to-text

NOOR does not bundle a speech model. Any of these optional workflows can produce
a transcript that the panel can use:

1. **Adobe Premiere Pro** — transcribe a sequence in the Text panel and export
   the transcript text.
2. **YouTube Studio** — copy the automatic or edited captions.
3. **Local Whisper** — run an open-source Whisper model on the exported audio
   and save the text.
4. **Any transcription service** — paste the resulting text into the panel.

Then use **Build captions** for timed caption layers, **Auto edit from
transcript** for kept-segment assembly, or **Cut the silences** with silence
ranges produced by the external tool.

## Speech-following auto zoom

`st_autozoom` is the only component left at **partial** status. NOOR's Auto zoom
tool now accepts speech/transcript segments as `start,end` lines, or uses comp
markers and fixed intervals. It creates zoom-in, hold and zoom-out scale
keyframes over each segment. Automatic speech detection still requires an
external speech service; paste its segment timings into the tool for a fully
transcript-driven result.

## AI features that are not claimed

- Automatic speech recognition inside the panel.
- Automatic silence detection from raw waveform.
- Generative music, voice or video.
- Any cloud API call.

No hidden network calls or paid activation exist in the extension. See
`DOCUMENTATION/Legal-and-Provenance.md` and `THIRD-PARTY-NOTICES.txt`.
