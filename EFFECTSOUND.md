SakuSains — Global Sound Design & Audio Production Standard
Scope: This is the permanent, channel-wide audio standard for every SakuSains video. It is not tied to one episode or topic. Read it before planning, sourcing, editing, mixing, or rendering audio for any video.

Per-video files: Create an episode-specific audio-cues.md and asset-register.md inside that video's folder. Do not replace or rewrite this global document for an individual episode.

1. Purpose and sound identity
Sound design must make SakuSains clearer, more engaging, and more emotionally coherent without competing with the science or narration. The audio should feel like a polished short-form science documentary: natural, precise, warm, dynamic, and thoughtfully restrained.

Core principles:
- Narration is the primary information channel and must remain easy to understand on phone speakers.
- Music supports the emotional arc; it must not dictate or distort the scientific message.
- Ambience establishes a place or atmosphere and should provide continuity between shots where appropriate.
- Foley reinforces actions visibly happening on screen.
- Sound effects support a visual transition or meaningful event. Do not add a sound to every cut.
- Scientific processes that do not produce audible sound must not be presented as if the sound effect were an actual recording of that process. Label or treat such sounds as stylized, non-diegetic design when appropriate.
- Prefer believable, understated sound over exaggerated cinematic impacts, sci-fi zaps, generic whooshes, or constant bass hits.
- Reuse a suitable, licensed asset when it remains effective; avoid unnecessary searches and downloads.
- Protect the user's limited ElevenLabs credits. Use ElevenLabs primarily for narration; source ordinary SFX from licensed libraries first.
2. Mandatory use for every video
Before planning audio for any episode:
1. Read this global effectsound.md.
2. Read the global audio skill at the path configured in the repository (recommended: .agents/skills/sakusains-audio/skill.md).
3. Read brand.md, saku.md, and production-guide.md.
4. Read the episode's research, script, storyboard, and visual direction.
5. Create or update the episode's own audio-cues.md and asset-register.md.
6. Keep episode-specific decisions in that video's folder. Do not put episode-specific cues into this global standard.
The production agent must explicitly confirm that it has read both global audio documents in its task summary. It must not claim to have used them if it has not.
3. Audio layers
Build the soundtrack from separate, editable layers. Not every episode needs every layer.
Layer	Function	Rules
Narration	Explains the science and leads the story	Clear, centered, natural, intelligible
Music	Emotional and structural support	Licensed/original, restrained under speech, intentional transitions
Ambience	Establishes environment and continuity	Subtle, loop-clean, no unwanted voices or noise
Foley	Gives physical actions tactile presence	Match visible action and material
SFX	Highlights meaningful events and transitions	Use sparingly; avoid repetitive generic effects
Scientific/abstract accent	Helps a viewer follow an invisible process	Explicitly stylized; never imply it is a literal recording unless it is
Silence / negative space	Creates emphasis and contrast	Use intentionally; not every moment needs music or SFX


4. Narration and ElevenLabs V4 workflow
SakuSains uses ElevenLabs V4 through the web interface manually unless the user explicitly changes this workflow. Do not assume API access, create API calls, or consume paid credits without approval.
Narration files
For each episode, prepare:
- voice.txt — one final, copy-ready narration script.
- voice-direction.md — voice character, delivery, pronunciation, pacing, emotional direction, and model/settings notes.
- audio-cues.md — when narration, music, ambience, Foley, and SFX should enter or leave.
Keep voice.txt clean. Put production directions, timestamps, scene labels, and non-spoken instructions in separate files. Use V4 audio tags only when they are supported and genuinely help vocal delivery. Do not insert environmental SFX instructions into voice.txt and expect them to become precise sound effects.
Voice direction
Default voice direction:
- Indonesian pronunciation should sound natural and conversational.
- Warm, clear, confident, curious, and suitable for a science explainer.
- Avoid a monotonous reading, advertising-style overacting, or exaggerated excitement.
- Use natural pauses and sentence lengths that work when spoken aloud.
- Check technical/scientific term pronunciation. Add a separate pronunciation note when necessary.
- Match delivery to the story: curiosity for the hook, clarity for explanations, restrained emphasis for discoveries, and a memorable but natural ending.
Manual workflow
1. Finalize and proofread voice.txt.
2. Estimate duration, then verify by generating and listening to the actual voice.
3. The user generates narration through ElevenLabs V4 web UI.
4. The user places the downloaded voice file in the episode's agreed audio folder.
5. Inspect the actual file's duration, format, sample rate, channels, noise, clipping, and delivery.
6. Align scene timings to the actual narration, not an assumed duration.
7. Do not call a video final until the actual narration has been integrated and checked.
8. Sound-effects sources and priority
Use this order unless the project has a specific licensed asset source:
1. Existing SakuSains-owned or previously cleared assets.
2. Freesound API and the original asset page, after inspecting the sound and license.
3. Other reputable libraries with an individually verified license.
4. Pixabay website Sound Effects page for manual discovery if useful; do not assume the Pixabay public API provides an audio/SFX search endpoint.
5. ElevenLabs Sound Effects Generator only when a suitable licensed asset cannot be found, the user approves the credit usage, and the expected value justifies it.
6. Original Foley or sound synthesis made by the production team when feasible.
Do not assume that an asset is free for every use just because it is searchable or downloadable. Review the current license on the source page for each asset.
Freesound
Freesound is the default API source for SFX discovery. Search using concrete descriptions of what should be heard, not vague concepts such as science sound.

Examples of reusable search patterns:
Need	Search examples
Wind and weather	gentle wind ambience, cold breeze, light rain close up
Rooms and places	quiet room tone, classroom ambience, forest ambience
Movement and transitions	soft cinematic whoosh, short airy sweep, subtle reverse whoosh
Clothing and object Foley	soft fabric movement, paper handling, wooden object set down
Nature and animals	bird wing flutter, fur rustle, leaves moving in breeze
Water	water drip close up, gentle water splash, underwater bubbles
Human actions	footsteps on tile, breathing natural, chair movement
Abstract accents	subtle tonal swell, soft low airy texture, gentle impact


Use abstract or designed accents only when they serve the edit. Avoid making biological, medical, or microscopic visuals sound like science-fiction machinery by default.
Pixabay
Use Pixabay API for image/video discovery and visual asset support. Its documented public API endpoints cover images and videos. Do not invent or assume a Pixabay API endpoint for audio search. If discovering Pixabay audio through its website, verify each individual asset's page, current content license, and download conditions manually.
6. Freesound API: credentials, search, preview, and download
Credential handling
Use server-side environment variables only. Recommended variable names:
FREESOUND_API_KEY=your_value_from_client_secret_api_key_column
FREESOUND_CLIENT_ID=your_client_id
# Only if a confidential OAuth client actually requires it:
FREESOUND_OAUTH_CLIENT_SECRET=your_oauth_client_secret
The Freesound credential page labels the token credential as Client secret/Api key. For token authentication, use the value from that column as FREESOUND_API_KEY. Do not assume the Client ID is the token API key. The Client ID is used for OAuth2 authorization flows.

Do not expose API keys, client secrets, access tokens, or refresh tokens in frontend JavaScript, committed source code, prompts, screenshots, logs, or Markdown asset registers.
Token authentication for search and previews
Use the header form:
Authorization: Token ${FREESOUND_API_KEY}
Search endpoint:
GET https://freesound.org/apiv2/search/
Example:
curl --fail-with-body --silent --show-error \
  -H "Authorization: Token ${FREESOUND_API_KEY}" \
  --get "https://freesound.org/apiv2/search/" \
  --data-urlencode "query=gentle wind ambience" \
  --data-urlencode "page_size=20" \
  --data-urlencode "fields=id,name,tags,description,username,license,url,duration,type,channels,filesize,samplerate,previews,created,avg_rating,num_ratings,num_downloads"
Request only fields supported by the live API response. Freesound recommends requesting the needed fields in the search request rather than issuing an extra detail request for every result.
Preview and original download
- Preview URLs are returned in the sound metadata and do not require OAuth2.
- Use HQ MP3/OGG previews to screen candidates and for a draft edit when quality is sufficient and usage terms allow it.
- Downloading the original uploaded file uses GET /apiv2/sounds/{sound_id}/download/ and requires OAuth2 with a Bearer access token.
- Do not claim that the API key alone downloads original files.
- Do not implement OAuth2 unless original downloads or another restricted resource genuinely require it.
- Current Freesound OAuth2 documentation requires PKCE with S256 for new applications registered from November 2026 onward. Follow the live documentation if OAuth2 is needed.
7. Pixabay API: safe usage
Recommended environment variable:
PIXABAY_API_KEY=your_pixabay_api_key
Documented endpoints:
- Images: https://pixabay.com/api/
- Videos: https://pixabay.com/api/videos/
Operational requirements from the current API documentation:
- Make requests from a server-side process, not exposed client-side code.
- Cache API requests for 24 hours.
- Respect the default limit of 100 requests per 60 seconds and inspect rate-limit headers.
- Do not perform systematic mass downloads.
- Temporary display of search results may use returned URLs, but permanent image hotlinking is not allowed. Download selected images to project storage.
- Videos may be embedded, but storing selected assets with the project is preferred.
- Show source information where API search results are displayed, as requested by Pixabay.
8. Candidate selection and license review
Search results are candidates, not approved assets. Listen to each preview and inspect the original source page before use.

Evaluate:
- Does the sound match the visible action and scene?
- Is the recording clean and free of clipping, distortion, excessive noise, or unwanted voices?
- Is its duration suitable? Can it be trimmed or looped cleanly?
- Is the sound's perspective plausible for the shot (close, distant, indoor, outdoor)?
- Does it contain music or other material that could create a rights or editing problem?
- Is the source creator identifiable?
- Is the exact license compatible with public posting and possible monetization?
License rules:
- Prefer CC0 when the asset is suitable.
- CC BY can be used only when attribution conditions are fulfilled.
- Do not use CC BY-NC for monetized or commercial output unless separate permission clearly allows it.
- Read the exact license shown on the individual asset page. Do not assume all sounds from one platform share a license.
- Check for embedded third-party music, samples, recognizable voices, or other rights issues.
- Keep evidence of the source and license at the time the asset was selected.
For Pixabay images/videos, check the Pixabay Content License and any relevant restrictions on recognizable people, trademarks, or implied endorsement. Do not treat the API's description as a complete legal review.
9. Asset register
Every used third-party asset must appear in the episode's asset-register.md.

Required fields:
Field	Requirement
Local filename	Required
Asset type	Required
Provider	Required
Asset ID	Required when available
Asset title	Required
Creator/username	Required
Source page URL	Required
Preview/download URL	When available; never include secret-bearing URLs
License label	Required
License terms URL	Required
Attribution text	Required; or explain why not required after checking
Date accessed	Required
Duration	Required for audio/video
Sample rate/channels	Required for audio when measurable
Scene/cue usage	Required
Local derivative	Required if edited
Edit notes	If edited


Suggested attribution format, adapted to the exact license:

Sound: "[Title]" by [Creator] — Freesound — [License] — [Source URL]

Keep full attribution in project documentation. On-screen credit is optional unless required or editorially useful; it should remain readable and unobtrusive.
10. Music, SFX, and credit economy
- Use licensed or original music. Do not use a copyrighted commercial song just because it is available in a search result.
- Search existing approved assets before making new API requests.
- Reuse a sound across adjacent shots only if it still fits and does not become repetitive.
- Generate or download only shortlisted assets; do not bulk-download search results.
- Keep ElevenLabs credits for narration. Use ElevenLabs Sound Effects only after checking free libraries and receiving user approval where credits could be consumed.
- Do not confuse ElevenLabs V4 vocal audio tags with a full environmental sound-effects generator.
- Voice effects such as reverb, distance, filters, or noise treatment should be intentional and applied only when they serve the voice direction.
11. Mixing and loudness
The narration should remain intelligible on phone speakers at ordinary listening volume.

Starting guidelines (adjust by listening and measurement):
- Keep narration clear, centered, and stable.
- Start music approximately 6–10 dB below narration while speech is active; adjust to avoid masking.
- Use automation or sidechain ducking where helpful.
- Keep ambience low and consistent.
- Place Foley/SFX only where they reinforce the picture.
- Use fades and crossfades to avoid clicks and abrupt changes.
- Check mono compatibility when practical.
- Avoid heavy denoising, compression, saturation, or reverb that makes speech metallic, pumping, distorted, or distant.
- Use the SakuSains production target of approximately -16 LUFS integrated stereo and no more than -1 dBTP true peak as an initial target, unless the production guide is updated. Measure the final export.
12. Per-video cue sheet template
Create videos/video-XXX/audio-cues.md for every episode. Adapt this template rather than copying fixed cues from another episode.
# Audio Cue Sheet — Video XXX

- Title:
- Target duration:
- Narration file:
- Music direction:
- Overall sound character:

| Cue ID | Scene/time | Layer | Sound purpose | Search query/source | Target duration | Selected asset | License status | Mix/transition notes |
|---|---|---|---|---|---:|---|---|---|
| A01 | | Ambience | | | | Pending | Pending | |
| A02 | | Foley | | | | Pending | Pending | |
| A03 | | SFX | | | | Pending | Pending | |

## Voice direction

## Music arc

## Mix notes

## Outstanding audio tasks
Do not leave placeholder assets marked as selected. Use Pending, Rejected, or Approved accurately.
13. Technical processing and file management
- Preserve the original downloaded asset in assets/audio/source/ when project storage permits.
- Put edited assets in assets/audio/processed/.
- Keep narration, music, ambience, Foley, and SFX on separate tracks until the final mix.
- Use descriptive filenames with provider and ID, e.g. sfx_wind_freesound_123456.mp3.
- Inspect actual format, duration, sample rate, bit depth, channels, and peak level with available tools such as FFprobe.
- Convert/resample only when required by the project pipeline. Avoid unnecessary repeated lossy encoding.
- Keep project paths portable and deterministic.
Suggested episode folder structure:
videos/video-XXX/
  assets/
    audio/
      source/
      processed/
      music/
      ambience/
      foley/
      sfx/
      voice/
  audio-cues.md
  asset-register.md
  voice.txt
  voice-direction.md
14. Final audio QA
Before final render approval:
1. Listen to the complete mix on headphones.
2. Listen again on ordinary phone/laptop speakers.
3. Confirm every SFX corresponds to an audible or visual reason.
4. Confirm narration is never masked by music or SFX.
5. Check transitions, fades, loop points, and silence.
6. Check for clipping, clicks, pops, distortion, unexpected noise, phase issues, or abrupt endings.
7. Check synchronization with the video.
8. Measure integrated loudness and true peak on the final export.
9. Confirm all assets have documented sources and licenses.
10. Confirm no API keys or secret tokens are present in files, logs, metadata, or Git history.
If the narration is not yet available, mark the output as a visual preview or audio placeholder. Do not call it the final video.
15. Completion checklist
- [ ] Global effectsound.md read.
- [ ] Global audio skill.md read.
- [ ] Episode-specific audio-cues.md created.
- [ ] Episode-specific asset-register.md created.
- [ ] voice.txt prepared and checked.
- [ ] Narration generated manually through ElevenLabs V4 by the user.
- [ ] Every selected SFX preview auditioned.
- [ ] Every used asset's license checked.
- [ ] Attribution recorded.
- [ ] Audio layers mixed separately.
- [ ] Narration intelligibility checked.
- [ ] Final loudness and true peak measured.
- [ ] Full mix listened to on headphones and speakers.
- [ ] Audio synchronized with final video.
- [ ] No secrets committed or exposed.
- [ ] Memory and episode documentation updated.
16. Official references
- Freesound API documentation: https://freesound.org/docs/api/
- Freesound authentication: https://freesound.org/docs/api/authentication.html
- Freesound API resources: https://freesound.org/docs/api/resources_apiv2.html
- Freesound terms: https://freesound.org/help/tos_web/
- Pixabay API documentation: https://pixabay.com/api/docs/
- Pixabay Content License: https://pixabay.com/service/license-summary/
- ElevenLabs Text to Speech: https://elevenlabs.io/docs/overview/capabilities/text-to-speech
- ElevenLabs Sound Effects: https://elevenlabs.io/docs/overview/capabilities/sound-effects
Always check the live official documentation if an endpoint, parameter, authentication flow, quota, or license term may have changed.