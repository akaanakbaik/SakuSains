Metadata

name
    sakusains-global-production-audio-media
version
    2.0.0
description
    Mandatory global SakuSains production skill. Orchestrates the user's complete creative skill stack (anti-slop, taste, editing, shorts, motion graphics, Remotion, Three.js, Obsidian, and ElevenLabs) alongside licensed real-media sourcing, Freesound/Pixabay workflows, narration, sound design, mixing, publishing, and quality assurance. MUST be read and applied before every SakuSains video.

SakuSains Global Production, Creative Skills, Audio & Media Skill
1. Mandatory activation

This is a global, reusable production skill for every SakuSains episode. It is not specific to one video or science topic. It extends beyond audio: every agent must also use the established creative, anti-slop, editing, motion-design, Remotion, Three.js, and Obsidian skill stack listed below.

Activate it whenever the task involves any of the following:

    planning, researching, scripting, storyboarding, designing, animating, editing, rendering, publishing, or reviewing any SakuSains video;
    applying the user's previously supplied creative, anti-slop, taste, editing, shorts, motion-graphics, Remotion, Three.js, or Obsidian skills;
    planning, writing, revising, or generating a SakuSains voiceover;
    finding, previewing, downloading, editing, or licensing music, SFX, ambience, or Foley;
    using ElevenLabs V4;
    using Pixabay or Freesound APIs;
    integrating audio assets into Remotion or another SakuSains editing pipeline;
    mixing, mastering, rendering, or QA for a SakuSains video.

Required reading before every video

Before any episode-specific work (research, concept, script, visual design, animation, audio, editing, rendering, or publishing), the agent MUST read:

    effectsound.md — the global SakuSains sound-design standard.
    This skill.md — the global audio/media sourcing and production workflow.
    brand.md, saku.md, and production-guide.md.
    The current episode's research, script, storyboard, and visual direction.

Recommended repository locations:

    docs/audio/effectsound.md
    .agents/skills/sakusains-global-production-audio-media/skill.md
    Episode audit: videos/video-XXX/skill-audit.md

If the repository currently stores these files elsewhere, locate and read the actual files rather than creating duplicates. Do not silently proceed if a required global file is missing; report the missing path and continue only with the parts that can be done safely.

At the start of each production task, record in the task notes that both global audio documents and the complete creative skill stack were reviewed. Do not claim this if they were not actually read.
1.1 Mandatory creative and production skill stack — every video

The user explicitly requires the following skill repositories to be audited and actively applied throughout every SakuSains video, not merely mentioned in a prompt. Read their current README, skill instructions (SKILL.md or equivalent), relevant references, and examples. If the skill is already installed locally, read the installed copy and verify its source/version. If it is not installed, retrieve or install it only through the user's approved agent environment and preserve existing configuration.
User-provided skills — required audit and application

    claude-animated-shorts —
    https://github.com/mromidev/claude-animated-shorts
    Apply its short-form storytelling, research-to-script, scene planning, production workflow, pacing, and delivery guidance.
    claude-remotion-skill —
    https://github.com/haidrrrry/claude-remotion-skill
    Apply its Remotion composition architecture, timing, animation, rendering, and implementation practices where compatible with the project.
    anti-slop —
    https://github.com/miqdadbadjuber/anti-slop
    Mandatory visual-quality gate. Reject generic AI-looking compositions, arbitrary decoration, excessive glow/gradients, repetitive templates, meaningless motion, weak hierarchy, inconsistent materials, and superficial polish that hides defects. Demand purposeful art direction and human-level design judgment.
    taste-skill —
    https://github.com/Leonxlnx/taste-skill
    Apply its taste and design-evaluation principles to composition, typography, color, spacing, visual hierarchy, restraint, consistency, and final polish.
    ghost-editor —
    https://github.com/kurbitaev/ghost-editor
    Audit and apply relevant editing workflow, timeline, editing-assistance, pacing, and finishing capabilities. Do not force unrelated functionality into the pipeline.
    claude-shorts —
    https://github.com/agricidaniel/claude-shorts
    Apply relevant short-form production, retention, story structure, and editorial practices. Verify repository purpose before use; do not assume it is identical to another shorts skill.
    threejs-skills —
    https://github.com/claudeai-x/threejs-skills
    Apply relevant Three.js scene, geometry, material, lighting, camera, animation, and performance guidance.
    Three.js-Claude-Skill-Package —
    https://github.com/OpenAEC-Foundation/Three.js-Claude-Skill-Package
    Apply relevant Three.js implementation and visualization guidance; reconcile overlaps with the other Three.js skill instead of duplicating systems.
    motion-skills —
    https://github.com/iart-ai/motion-skills
    Apply motion-design, timing, transitions, composition, and animation principles where relevant.
    motion-graphics —
    https://github.com/Barty-Bart/motion-graphics
    Apply suitable motion-graphics techniques for explanatory graphics, titles, labels, transitions, and visual storytelling.
    Motion-graphics-skill —
    https://github.com/mattypark/Motion-graphics-skill
    Audit and use relevant motion-graphics patterns. Combine with other motion skills without redundant or conflicting implementations.
    MotionClone —
    https://github.com/LPengYang/MotionClone
    Inspect its current purpose, requirements, and compatibility. Use only the capabilities that genuinely improve the episode. The user listed this same repository twice (items 12 and 13 in the original list); audit and integrate it once, not twice.
    hyperframes —
    https://github.com/heygen-com/hyperframes
    Audit its capabilities and compatibility. Use as a complementary tool only if it improves the workflow; do not replace Remotion or introduce a competing render pipeline without a clear technical reason.
    awesome-claude-video-skills —
    https://github.com/zhuyansen/awesome-claude-video-skills
    Inspect the collection for relevant video-production skills, identify useful additions, and apply relevant ones after checking their source, instructions, and compatibility.
    obsidian-skills —
    https://github.com/obsidianmd/obsidian-skills
    Use for persistent production memory, structured episode notes, references, decisions, and continuity across SakuSains sessions. Respect the project's established vault and file structure.

The original user list contains 16 entries because MotionClone appears twice. All 15 unique repositories above are accounted for.
Additional mandatory skill source

    Official ElevenLabs skills —
    https://github.com/elevenlabs/skills
    Audit and apply the relevant text-to-speech, voice direction, and sound-effects skills. SakuSains uses manual ElevenLabs V4 web UI by default; do not switch to API usage or incur paid generations without explicit approval.

How the agent must use the skills

For every episode:

    Create or update a skill-audit.md in the episode folder.
    List every unique user-provided repository and the official ElevenLabs skill source.
    Read the current instructions and identify concrete techniques relevant to that episode.
    Apply anti-slop and taste-skill as mandatory quality controls, not optional inspiration.
    Apply the shorts/storytelling skills during research, hook design, scriptwriting, pacing, and retention planning.
    Apply editing and motion-graphics skills during storyboard, transitions, camera movement, 2D explanatory graphics, and scene timing.
    Apply Remotion and Three.js skills during implementation, deterministic animation, camera/lighting/material setup, rendering, and optimization.
    Apply Obsidian skills when updating long-term project memory and episode notes.
    Apply ElevenLabs skills when preparing V4 voice direction, tags, pronunciation, and any permitted sound-effects workflow.
    Record exact evidence of application: file/section read, technique selected, artifact changed, and where the result appears.

A skill is not considered used simply because its repository was cloned, installed, or named in a prompt. The episode must demonstrate practical application. Conversely, do not force irrelevant functions into the video. If a repository is inaccessible, incompatible, deprecated, or irrelevant to a particular production step, record the blocker and the reason; do not falsely claim full application. Continue with the closest compatible documented method.
Mandatory anti-slop and visual taste gate

Before approving any scene, inspect it using these questions:

    Does every visual element serve the science, story, character, or composition?
    Is the composition specific to this episode rather than a generic AI template?
    Are typography, spacing, color, contrast, lighting, texture, and hierarchy deliberate?
    Are camera movements motivated by the story?
    Are effects restrained and technically justified?
    Do anatomy, proportions, facial expressions, object contacts, shadows, perspective, and materials look credible?
    Do transitions preserve spatial and temporal continuity?
    Does the scene remain clear on a phone screen?
    Could any decoration, glow, particle, label, or animation be removed without reducing understanding? If yes, remove it unless it serves a clear artistic purpose.
    Is the scene genuinely polished, or does it merely contain many effects?

Reject and revise generic AI-slop, uncanny faces, malformed hands, morphing anatomy, floaty movement, random camera motion, repetitive transitions, overdesigned HUDs, excessive gradients/glow, plastic-looking materials, and meaningless particles. Do not cover defects with more effects; fix the underlying model, rig, timing, lighting, composition, or asset.
Global SakuSains visual and production continuity

Carry forward the production standards established in prior user prompts:

    Hybrid media: use licensed real photography/footage for believable human actions and real-world examples; use 2D for labels/diagrams and detailed 3D for invisible scientific processes or scenes that benefit from depth.
    Search broadly for references, including Google Images for discovery, but download only from verified original sources with permitted licenses. Keep complete provenance in the episode asset-register.md.
    Prioritize realistic anatomy, stable character identity, facial expressions, body mechanics, contact, fabric/hair behavior, physically plausible motion, material response, lighting, perspective, camera continuity, and smooth scene transitions.
    Use motivated wide, medium, close-up, macro, tracking, dolly, pan, tilt, orbit, and push/pull movements when appropriate. Avoid camera motion for decoration alone.
    Use physics-informed motion where appropriate: mass, inertia, momentum, acceleration/deceleration, contact, gravity, easing, anticipation, follow-through, overlap, and secondary motion.
    Blend 2D and 3D intentionally. Keep scientific visualizations accurate and clearly distinguish real imagery, published scientific figures, reconstructions, and conceptual animation.
    If useful, show a small, readable source credit on-screen when a scientific figure or data is shown; keep full references in research.md.
    Maintain vertical 9:16, 1080×1920, 30 FPS, and the established H.264/BT.709/yuv420p output profile unless the user changes it.
    Keep subtitles in the lower-middle safe area, above the too-low placement used in Video 001, and check platform UI safe zones.
    All animation must be deterministic in Remotion and inspected in rendered frames, not just code previews.
    Use the user's chosen production model without second-guessing or trying to optimize that choice.

Required skill compliance report

At the end of each episode, include a skill matrix with columns:

    Skill/repository;
    source/version checked;
    instructions read;
    concrete capability applied;
    artifact or scene where applied;
    status (Applied, Partially applied, Blocked, or Not relevant);
    evidence or reason.

Do not mark a skill Applied based only on installation. Any Blocked, Partially applied, or Not relevant status must include an honest explanation. Keep this report in the episode skill-audit.md and summarize it in the final production report.
2. Mission and operating principles

Produce a coherent, high-quality, rights-aware audio experience that supports the science story and stays clear on phones.

Always:

    prioritize narration clarity;
    use real, licensed sound assets when they improve the scene;
    use music and SFX sparingly and intentionally;
    keep every source traceable;
    respect API quotas and platform terms;
    protect API credentials;
    conserve the user's ElevenLabs credits;
    preserve separate source and processed audio files;
    inspect the actual final mix rather than judging only by waveform or code.

Never:

    fabricate source URLs, licenses, asset IDs, creators, or API success;
    assume a downloadable asset is commercially usable;
    use CC BY-NC for monetized/commercial output without separate permission;
    invent a Pixabay audio API endpoint;
    expose API credentials in browser code, repository files, logs, screenshots, or prompts;
    use a sound effect to imply an unsupported scientific mechanism;
    treat ElevenLabs vocal tags as a reliable replacement for a complete environmental SFX workflow.

3. Required episode outputs

For every video, prepare or update:

    voice.txt — one final, copy-ready narration script;
    voice-direction.md — narrator character, delivery, pronunciation, pacing, and V4 direction;
    audio-cues.md — episode-specific sound timeline and mix cues;
    asset-register.md — every selected third-party visual/audio asset, origin, creator, license, attribution, and usage;
    research.md — scientific source support for claims and any original research visuals;
    skill-audit.md — all required skill sources, what was read, what was applied, evidence, and any honest blockers.

The global effectsound.md and skill.md are standards, not per-video cue sheets. Do not overwrite them with episode-specific content.
4. Credential configuration and security

Use environment variables. The exact names may follow the existing project configuration, but the recommended names are:
PIXABAY_API_KEY=...
FREESOUND_API_KEY=...
FREESOUND_CLIENT_ID=...
# Only when a confidential OAuth client requires it:
FREESOUND_OAUTH_CLIENT_SECRET=...
Freesound credential interpretation

Freesound's credential page labels a column Client secret/Api key. The value from that column is used as the token API key for normal read/search requests. Store it as FREESOUND_API_KEY.

The Client ID is separate and is used in OAuth2 authorization. Do not confuse Client ID with the token API key.

A separate OAuth client secret is only relevant if the OAuth application configuration requires it. Freesound documents that public OAuth clients may not need a client secret. Do not automatically duplicate the token API key into an OAuth client-secret variable.
Secret handling rules

    Keep .env out of Git. Confirm .gitignore covers it and any local secret files.
    Use a server-side process for API requests.
    Never put keys in frontend JavaScript or files served to the browser.
    Never print full key values in logs or task reports.
    Never paste secrets into voice.txt, Markdown docs, README files, commit messages, screenshots, or prompts.
    Redact credentials if a command or error prints request URLs with token parameters.
    If a key was exposed publicly, advise the user to rotate/revoke it through the provider.

5. Pixabay API workflow

Pixabay's documented public API supports image and video search.

Endpoints:

    Images: https://pixabay.com/api/
    Videos: https://pixabay.com/api/videos/

Use PIXABAY_API_KEY server-side as the key parameter. Do not expose it to the browser.

Requirements:

    Cache requests for 24 hours.
    Respect the default 100 requests per 60-second rate limit and inspect response headers.
    Do not issue lots of automated queries or systematic mass downloads.
    Use a small number of focused queries derived from the storyboard.
    Download selected images to project storage for permanent use; permanent hotlinking of images is not allowed.
    Videos can be embedded according to Pixabay's API terms, but local project storage is generally preferable for reproducible renders.
    When showing API search results, show users the source of the image/video as requested by Pixabay.
    Check the current Pixabay Content License and any relevant restrictions before publishing identifiable people, trademarks, or commercial-looking endorsements.

Do not assume Pixabay's public API provides audio or sound-effects search. If searching audio on Pixabay's website manually, verify the specific source page and current license; otherwise use Freesound or another approved audio provider.
6. Freesound API workflow
6.1 Token authentication

Use the value from Freesound's Client secret/Api key credential column as FREESOUND_API_KEY.

Recommended header:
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

Ask for the fields required to evaluate the candidate in the same search request. Check the live API documentation for current field names.
6.2 Search query design

Describe the audible event, recording distance/perspective, and texture.

Good examples:

    gentle cold wind ambience
    quiet indoor room tone
    soft fabric rustling close up
    light footsteps on wooden floor
    subtle cinematic whoosh
    bird wing flutter natural
    water dripping close up
    soft emotional musical swell

Avoid broad, unhelpful searches such as science, cool effect, or video sound.
6.3 Candidate discovery

    Start from the current storyboard and audio-cues.
    Search one cue at a time.
    Request 10–20 candidates initially.
    If needed, try one or two distinct alternate queries.
    Cache results and avoid repeating identical searches unnecessarily.
    Do not download every result.
    Listen to the HQ preview before approval.
    Open and inspect the original Freesound asset page.
    Check creator, title, tags, description, license, duration, sample rate, channels, and any remix/third-party content concerns.
    Select only the minimum number of assets required.

6.4 Previews vs original download

    Search results can include preview URLs.
    MP3/OGG previews do not require OAuth2.
    Preview audio may be adequate for a draft or final output only if its quality and terms are suitable.
    Original file download uses GET /apiv2/sounds/{sound_id}/download/ and requires OAuth2 Bearer authentication.
    Do not claim an API key alone provides original-file access.
    Implement OAuth2 only when original-quality downloads are necessary and the user has approved the setup.
    Current official Freesound documentation requires PKCE with S256 for applications registered from November 2026 onward. Follow the live OAuth documentation rather than using outdated examples.

7. License review and clearance

For every asset, inspect the license on the original provider page at selection time.

General rules:

    Prefer CC0 when suitable.
    CC BY requires compliant attribution.
    CC BY-NC is not permitted for monetized/commercial SakuSains use unless the rightsholder gives separate permission that clearly covers the intended use.
    Do not assume all Freesound assets use the same license.
    Look for embedded samples, recognizable music, voices, and third-party material.
    Keep the exact license label and license URL in the asset register.
    Preserve attribution details even if the final video does not show on-screen credits.

Freesound's gen_ai_preference metadata, if present, is not the copyright license. Do not treat it as permission to train models or reuse audio outside the actual license terms.

For any non-standard or unclear license, do not use the asset until clarified.
8. Audio asset register

Every used asset must be documented in the episode's asset-register.md.

Required fields:

    local filename;
    type (music, ambience, SFX, Foley, voice, image, or video);
    provider;
    provider asset ID;
    title;
    creator/username;
    source page URL;
    preview/download URL if relevant (no tokens or secrets);
    exact license label;
    license URL;
    attribution text;
    date accessed;
    duration and technical properties;
    scene/cue where used;
    edits and derivative filename.

Never use guessed or invented attribution. If information is missing, mark it as missing and do not silently approve the asset.
9. ElevenLabs V4 narration and sound tools

SakuSains uses ElevenLabs V4 through manual web UI workflow by default.

    Use ElevenLabs V4 primarily for the narration.
    Keep voice.txt as one clean final script.
    Keep pronunciation notes and performance direction in voice-direction.md.
    Use V4 audio tags selectively and verify current compatibility with the selected model.
    Do not insert sound-design instructions such as cold wind, camera whoosh, or skin movement into voice.txt expecting precise environmental SFX.
    Treat Text-to-Speech Audio Effects (filter, space/reverb, distance, noise/background treatment) separately from a sound-effects generator.
    Use ElevenLabs Sound Effects only when an appropriate asset cannot be sourced, credit cost is checked, and the user approves the expenditure.
    Do not use paid generations for ordinary wind, footsteps, whooshes, cloth movement, or room tone if a suitable licensed asset is readily available.
    Do not create multiple generations merely to audition minor variations when the user's free credit balance is limited.

10. Audio cue sheet generation

Create audio-cues.md per episode. Derive it from the episode's storytelling and final storyboard; do not reuse another video's fixed SFX list.

For every cue, specify:

    cue ID;
    scene and approximate time range;
    audio layer;
    narrative/visual purpose;
    desired acoustic qualities;
    preferred search terms;
    target duration and looping needs;
    selected asset and source;
    license state;
    mix level/automation notes;
    transition in/out.

Use Pending, Shortlisted, Approved, or Rejected status accurately. Never invent a selected asset ID.
11. Audio edit and mix

Keep narration, music, ambience, Foley, and SFX as separate tracks until final mix.

Suggested process:

    Import and inspect the original audio.
    Trim only unwanted silence/noise; preserve natural breaths unless editorially distracting.
    Apply fades and crossfades.
    Add EQ only to solve audible issues.
    Use compression gently and only if needed.
    Use sidechain or keyframe ducking so music and ambience do not mask speech.
    Keep narration centered and intelligible.
    Use stereo placement carefully; ensure mono playback remains clear.
    Check transitions and loop points.
    Measure integrated loudness and true peak on the final export.

Starting targets for the current SakuSains workflow:

    approximately -16 LUFS integrated stereo;
    no more than -1 dBTP true peak.

These are initial targets, not substitutes for listening. Start music roughly 6–10 dB below narration while speech is active, then adjust to suit the actual mix. Do not overcompress or denoise until speech sounds metallic, pumping, or unnatural.
12. Technical and file management

Keep original files and edited derivatives separate whenever practical.

Suggested per-video structure:
videos/video-XXX/
  assets/
    audio/
      source/
      processed/
      voice/
      music/
      ambience/
      foley/
      sfx/
  voice.txt
  voice-direction.md
  audio-cues.md
  asset-register.md

Use descriptive filenames, e.g. sfx_soft_wind_freesound_123456.mp3. Inspect audio with FFprobe or equivalent before editing. Avoid repeated lossy conversions. Keep paths deterministic and repository-friendly.
13. Final audio quality assurance

Before final approval:

    listen to the complete mix on headphones;
    listen again on ordinary phone/laptop speakers;
    check narration intelligibility;
    check if music masks any speech;
    verify every effect supports a visible action or story purpose;
    inspect fades, loops, clicks, pops, clipping, distortion, and abrupt endings;
    inspect synchronization with final picture;
    measure integrated loudness and true peak;
    verify all used assets have provenance and license records;
    verify no keys, client secrets, OAuth tokens, or signed URLs are committed or logged.

If narration is not yet supplied by the user, mark the render as a visual preview or audio placeholder. Do not claim the final video is complete.
14. Completion checklist

    Read global effectsound.md.
    Read this global skill.md before any episode work.
    Read brand.md, saku.md, and production-guide.md.
    Audit and apply all unique user-provided creative/video skills, including anti-slop, taste-skill, editing, motion, Remotion, Three.js, and Obsidian.
    Create/update episode skill-audit.md with evidence of practical skill use.
    Pass the mandatory anti-slop and visual-taste gate for every scene.
    Read this global skill.md.
    Read SakuSains brand and production documentation.
    Read episode research, script, and storyboard.
    Create episode audio-cues.md.
    Create/update episode asset-register.md.
    Prepare final voice.txt and separate voice direction.
    Generate narration manually through ElevenLabs V4 (user action).
    Search and audition candidate SFX.
    Verify each selected asset's exact license.
    Document source and attribution.
    Mix separate audio layers.
    Inspect the complete mix on headphones and speakers.
    Measure loudness and true peak.
    Check audio/video synchronization.
    Confirm no secrets are exposed or committed.
    Update episode memory and production notes.

15. Official documentation

    Freesound API documentation: https://freesound.org/docs/api/
    Freesound authentication: https://freesound.org/docs/api/authentication.html
    Freesound API resources: https://freesound.org/docs/api/resources_apiv2.html
    Freesound terms: https://freesound.org/help/tos_web/
    Pixabay API documentation: https://pixabay.com/api/docs/
    Pixabay Content License: https://pixabay.com/service/license-summary/
    ElevenLabs Text to Speech: https://elevenlabs.io/docs/overview/capabilities/text-to-speech
    ElevenLabs Sound Effects: https://elevenlabs.io/docs/overview/capabilities/sound-effects

Check official live documentation whenever API endpoints, fields, authentication, quotas, or licenses may have changed.