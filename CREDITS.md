# Credits

Everything outside Wishpuff's own work that it uses, learned from or was
tested with. Licences for shipped code and fonts are in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Software

- **three.js** (MIT): the WebGL renderer for the cake and the dandelion.
- **Vite** and **TypeScript**: the build, pinned in `package.json`.
- **satori** and **@resvg/resvg-wasm** (MPL-2.0): the link-preview images.
- **culori** (MIT): building the OKLCH colour ramps (build time only).
- **vitest**, and **playwright-core** (Apache-2.0), used only to drive WebKit
  and Firefox in testing; Chrome is driven over CDP directly.
- **gokayfem/glsl-studies** (MIT): the flame shader's shell profile and colour
  ramp are adapted from its soot-flame study, and the dandelion's fibre
  lighting follows the method its milkweed-seed study describes.
- The build skill's `probe.mjs`, `contrast.mjs` and `sloplint.mjs` scripts
  (sloplint is vendored from Nutlope/hallmark) were used for verification.
  They aren't part of this repository.

## Fonts (SIL Open Font License 1.1)

- Bricolage Grotesque by Mathieu Triay and the Bricolage Grotesque Project
  Authors.
- Atkinson Hyperlegible Next by the Braille Institute and the Atkinson
  Hyperlegible Next Project Authors.
- Sacramento by Brian J. Bonislawsky (Astigmatic).

## Methods and papers

Breath and wind-noise detection:

- Spectral flatness, the ratio of the geometric to the arithmetic mean of the
  power spectrum: A. H. Gray and J. D. Markel, "A spectral-flatness measure
  for studying the autocorrelation method of linear prediction of speech
  analysis", IEEE Trans. ASSP 22(3), 1974; and J. D. Johnston, "Transform
  coding of audio signals using perceptual noise criteria", IEEE JSAC 6(2),
  1988.
- Wind noise on small microphones as loud, low-frequency, noise-like
  turbulence, detected from low-band energy and spectral shape: C. M. Nelke
  and P. Vary, "Measurement, analysis and simulation of wind noise signals
  for mobile communication devices", IWAENC 2014; and C. M. Nelke,
  N. Chatlani, C. Beaugeant and P. Vary, "Single microphone wind noise PSD
  estimation using signal centroids", ICASSP 2014.
- The Web Audio API specification (W3C), for the AnalyserNode's Blackman
  window, dB scale and smoothing. The offline spectrum code reproduces them,
  so the corpus is scored on the same numbers the browser sees.

The detector's thresholds and its small logistic shape score are Wishpuff's
own, fitted on the corpus's tuning split (see `docs/phase0-results.md`).

Light and matter:

- S. R. Marschner, H. W. Jensen, M. Cammarano, S. Worley and P. Hanrahan,
  "Light scattering from human hair fibers", SIGGRAPH 2003: the forward
  transmission (TT) lobe that makes the dandelion's pappus glow when the sun
  is behind it.
- C. Cummins et al., "A separated vortex ring underlies the flight of the
  dandelion", Nature 562, 2018: why seeds rise and drift slowly rather than
  drop.
- The candle flame's look (a blackbody-coloured luminous shell around a dark,
  cooler core, with a blue base) follows the glsl-studies soot-flame study and
  the volume-transport reference it cites: Pharr, Jakob and Humphreys,
  *Physically Based Rendering*, 4th edition.

## Sounds

Every sound Wishpuff plays (room tone, the whoosh of seeds leaving, the chime
when the lights come up) is synthesised in the browser by `src/audio/synth.ts`.
No recorded sound ships.

## Test recordings

The detector was tuned and tested on 398 recordings of real people, plus
ten synthetic talking clips from macOS `say`. The audio is kept out of this
repository, and none of it ships. `docs/corpus-manifest.csv` lists every clip
with its source, author, licence and split.

- **Coswara** (IISc LEAP Lab, CC BY 4.0), 196 clips: breathing, coughs,
  counting and sustained vowels, recorded by participants on their own phones
  and laptops through a web page. N. Sharma et al., "Coswara — A Database of
  Breathing, Cough, and Voice Sounds for COVID-19 Diagnosis", Interspeech
  2020. https://github.com/iiscleap/Coswara-Data
- **Freesound**, 202 clips under CC0 1.0, CC BY 3.0 or CC BY 4.0, fetched
  without an account:

| Title | Author | Licence | Used as | Source |
| --- | --- | --- | --- | --- |
| Tapping on the phone screen  tab tablet finger ifinger | bogenseeberg | CC-BY-3.0 | tap | https://freesound.org/people/bogenseeberg/sounds/586923/ |
| Air Conditioner ambience_01.wav | ceberation | CC-BY-3.0 | fan | https://freesound.org/people/ceberation/sounds/235509/ |
| Speech_Signal_Processing_Male.wav | dpsa | CC-BY-3.0 | speech | https://freesound.org/people/dpsa/sounds/341507/ |
| iZaiah- Shhhh24bit.wav | iZaiah | CC-BY-3.0 | shh | https://freesound.org/people/iZaiah/sounds/155411/ |
| Fake Wind - Blowing into the Mic - 30 sec.wav | joshenanigans | CC-BY-3.0 | blow_close | https://freesound.org/people/joshenanigans/sounds/128898/ |
| Ambient outdoor wind | laurenmartin236 | CC-BY-3.0 | wind | https://freesound.org/people/laurenmartin236/sounds/215952/ |
| bright_wind.aif | milo | CC-BY-3.0 | wind | https://freesound.org/people/milo/sounds/17339/ |
| Breathe In, Blow Out | retropttam | CC-BY-3.0 | blow_close | https://freesound.org/people/retropttam/sounds/177278/ |
| low wind mic blow.mp3 | sonsdebarcelona | CC-BY-3.0 | blow_close | https://freesound.org/people/sonsdebarcelona/sounds/187816/ |
| restaurant ambience | soundmast123 | CC-BY-3.0 | room_loud | https://freesound.org/people/soundmast123/sounds/504900/ |
| house_fan2.flac | Staile | CC-BY-3.0 | fan | https://freesound.org/people/Staile/sounds/34389/ |
| Heavy Wind on Microphone.wav | Stevious42 | CC-BY-3.0 | wind | https://freesound.org/people/Stevious42/sounds/259648/ |
| Ambience_Outdoor_Wind_Birds.wav | Tdude9000 | CC-BY-3.0 | wind | https://freesound.org/people/Tdude9000/sounds/138294/ |
| small cafe ambience.wav | Tomlija | CC-BY-3.0 | room_loud | https://freesound.org/people/Tomlija/sounds/99632/ |
| Female Whispering "No" | vee18551 | CC-BY-3.0 | whisper | https://freesound.org/people/vee18551/sounds/277382/ |
| 3 people celebrating a birthday in a traffic jam | aisselles | CC-BY-4.0 | singing | https://freesound.org/people/aisselles/sounds/759392/ |
| Blowing-out-the-candle.wav | AlessandroSposetti | CC-BY-4.0 | blow_far | https://freesound.org/people/AlessandroSposetti/sounds/558946/ |
| Playing CD (SoundAction 221) | alexarje | CC-BY-4.0 | music | https://freesound.org/people/alexarje/sounds/863199/ |
| Fingers on table (SoundAction 289) | alexarje | CC-BY-4.0 | tap | https://freesound.org/people/alexarje/sounds/863267/ |
| Blowing Candle (SoundAction 322) | alexarje | CC-BY-4.0 | blow_far | https://freesound.org/people/alexarje/sounds/863300/ |
| Fan.wav | Augdog | CC-BY-4.0 | fan | https://freesound.org/people/Augdog/sounds/198436/ |
| Ambient Piano Music #5 | benpm | CC-BY-4.0 | music | https://freesound.org/people/benpm/sounds/321146/ |
| Kerze - auspusten.wav | BockelSound | CC-BY-4.0 | blow_far | https://freesound.org/people/BockelSound/sounds/488644/ |
| Laughing on account | BrainClaim | CC-BY-4.0 | laugh | https://freesound.org/people/BrainClaim/sounds/848268/ |
| Blowing Air | Cpfcfan10 | CC-BY-4.0 | blow_close | https://freesound.org/people/Cpfcfan10/sounds/618864/ |
| LondonRadio.wav | dangerbabe | CC-BY-4.0 | music | https://freesound.org/people/dangerbabe/sounds/49536/ |
| VOXWhsp-Blue Snowball Microphone, MCU_Whispering_Nicholas Judy_TDC | designerschoice | CC-BY-4.0 | whisper | https://freesound.org/people/designerschoice/sounds/811272/ |
| COMMic-Blue Snowball Microphone, CU_Blow Into_Nicholas Judy_TDC | designerschoice | CC-BY-4.0 | blow_close | https://freesound.org/people/designerschoice/sounds/861711/ |
| mic-wind-vento-microfone-eitabyte.wav | eitabyte | CC-BY-4.0 | wind | https://freesound.org/people/eitabyte/sounds/554273/ |
| Voice 002 Samantha whispered.m4a | elcharrua | CC-BY-4.0 | whisper | https://freesound.org/people/elcharrua/sounds/541677/ |
| Shh.mp3 | fallbackcrush | CC-BY-4.0 | shh | https://freesound.org/people/fallbackcrush/sounds/360590/ |
| Female_laugh_04.wav | fmaudio | CC-BY-4.0 | laugh | https://freesound.org/people/fmaudio/sounds/152997/ |
| cough9.aiff | Fratz | CC-BY-4.0 | cough | https://freesound.org/people/Fratz/sounds/19124/ |
| Nightime fan | iPadpn | CC-BY-4.0 | fan | https://freesound.org/people/iPadpn/sounds/861015/ |
| Girl Cough.mp3 | J.Zazvurek | CC-BY-4.0 | cough | https://freesound.org/people/J.Zazvurek/sounds/45578/ |
| Female Voice whispering Nine Six Beats | Jagadamba | CC-BY-4.0 | whisper | https://freesound.org/people/Jagadamba/sounds/255881/ |
| Male voice saying Good Day | Jagadamba | CC-BY-4.0 | speech | https://freesound.org/people/Jagadamba/sounds/257045/ |
| Voice acting Demo Male voice | JMProductionsFX | CC-BY-4.0 | speech | https://freesound.org/people/JMProductionsFX/sounds/852810/ |
| double_cough_01.wav | joedeshon | CC-BY-4.0 | cough | https://freesound.org/people/joedeshon/sounds/266019/ |
| room-tone bedroom 757 PM 240215_0664 | klankbeeld | CC-BY-4.0 | room_quiet | https://freesound.org/people/klankbeeld/sounds/735342/ |
| room-tone apartment 656 AM 240215_0663 | klankbeeld | CC-BY-4.0 | room_quiet | https://freesound.org/people/klankbeeld/sounds/751329/ |
| storm wind trees suburb 749 150331_0554 | klankbeeld | CC-BY-4.0 | wind | https://freesound.org/people/klankbeeld/sounds/772663/ |
| wind in city bare trees 1554 150331_0554 | klankbeeld | CC-BY-4.0 | wind | https://freesound.org/people/klankbeeld/sounds/809835/ |
| Happy birthday song.wav | michellelindemann1 | CC-BY-4.0 | singing | https://freesound.org/people/michellelindemann1/sounds/521217/ |
| nixeno - restaurant ambience with classical music.mp3 | nixeno | CC-BY-4.0 | music | https://freesound.org/people/nixeno/sounds/426916/ |
| Tapping away on a smartphone | pfranzen | CC-BY-4.0 | tap | https://freesound.org/people/pfranzen/sounds/326728/ |
| English Male Voice Speech about SampleBrain | qubodup | CC-BY-4.0 | speech | https://freesound.org/people/qubodup/sounds/863803/ |
| DB COUGH 003.wav | sandyrb | CC-BY-4.0 | cough | https://freesound.org/people/sandyrb/sounds/41387/ |
| 2024.01.31 Wind | TeamEnFil | CC-BY-4.0 | wind | https://freesound.org/people/TeamEnFil/sounds/721326/ |
| Wind.mp3 | TiesWijnen | CC-BY-4.0 | wind | https://freesound.org/people/TiesWijnen/sounds/339943/ |
| cur1350_whispers.wav | tim.kahn | CC-BY-4.0 | whisper | https://freesound.org/people/tim.kahn/sounds/53240/ |
| wide_open_whisper.wav | tim.kahn | CC-BY-4.0 | whisper | https://freesound.org/people/tim.kahn/sounds/93937/ |
| 1 to 10 - female - whisper - tape recorder | Valerie-Vivegnis | CC-BY-4.0 | whisper | https://freesound.org/people/Valerie-Vivegnis/sounds/838061/ |
| REALLY LOUD SHHHHHHHH | Vsessa | CC-BY-4.0 | shh | https://freesound.org/people/Vsessa/sounds/854462/ |
| Suck&Blow.wav | 4Cairnz | CC0-1.0 | blow_close | https://freesound.org/people/4Cairnz/sounds/689639/ |
| Singing Voice 3 octaves.wav | afleetingspeck | CC0-1.0 | singing | https://freesound.org/people/afleetingspeck/sounds/256994/ |
| Smartphone Touchscreen Tapping, Texting or Messaging, Gaming | ahriik | CC0-1.0 | tap | https://freesound.org/people/ahriik/sounds/631822/ |
| Woman shushing soothing baby shh shh shh | akoecreative | CC0-1.0 | shh | https://freesound.org/people/akoecreative/sounds/790619/ |
| Blowing Air  | aldenroth2 | CC0-1.0 | blow_close | https://freesound.org/people/aldenroth2/sounds/272018/ |
| House Room Tone | aleclubin | CC0-1.0 | room_quiet | https://freesound.org/people/aleclubin/sounds/641306/ |
| Whisper.wav | AlexMiller2000 | CC0-1.0 | whisper | https://freesound.org/people/AlexMiller2000/sounds/620041/ |
| QUIET CAFE, CHATTER, MILK FROTHING MACHINE, atmos atmosphere wildtrack ambience.mp3 | Anya_Media | CC0-1.0 | room_loud | https://freesound.org/people/Anya_Media/sounds/437461/ |
| Wind on microphone | Argande102 | CC0-1.0 | wind | https://freesound.org/people/Argande102/sounds/170439/ |
| whispered hello goodbye german english.wav | balloonhead | CC0-1.0 | whisper | https://freesound.org/people/balloonhead/sounds/364972/ |
| Kid blowing into the microphone | bassimat | CC0-1.0 | blow_close | https://freesound.org/people/bassimat/sounds/825880/ |
| Man Blowing Candle Out.wav | bbrocer | CC0-1.0 | blow_far | https://freesound.org/people/bbrocer/sounds/382667/ |
| Happy Birthday | beautifuldaymonster1968 | CC0-1.0 | singing | https://freesound.org/people/beautifuldaymonster1968/sounds/746785/ |
| Happy Birthday, One Child Singing | beautifuldaymonster1968 | CC0-1.0 | singing | https://freesound.org/people/beautifuldaymonster1968/sounds/770323/ |
| Happy Birthday, by Group of Children | beautifuldaymonster1968 | CC0-1.0 | singing | https://freesound.org/people/beautifuldaymonster1968/sounds/770325/ |
| The Standard Corporate Office Happy Birthday | beautifuldaymonster1968 | CC0-1.0 | singing | https://freesound.org/people/beautifuldaymonster1968/sounds/770327/ |
| man hey sing loud.flac | befreezz | CC0-1.0 | singing | https://freesound.org/people/befreezz/sounds/403908/ |
| Ambience_Restaurant_01.wav | BenDrain | CC0-1.0 | room_loud | https://freesound.org/people/BenDrain/sounds/488055/ |
| F - Piano Chord | blakengouda | CC0-1.0 | music | https://freesound.org/people/blakengouda/sounds/528026/ |
| sp0s5e | blind_owl | CC0-1.0 | speech | https://freesound.org/people/blind_owl/sounds/778245/ |
| sp0s6e | blind_owl | CC0-1.0 | speech | https://freesound.org/people/blind_owl/sounds/778247/ |
| sp0s8e | blind_owl | CC0-1.0 | speech | https://freesound.org/people/blind_owl/sounds/778251/ |
| sp2s0e | blind_owl | CC0-1.0 | speech | https://freesound.org/people/blind_owl/sounds/778277/ |
| sp2s1e | blind_owl | CC0-1.0 | speech | https://freesound.org/people/blind_owl/sounds/778279/ |
| Soft Room Tone | callmethefoo | CC0-1.0 | room_quiet | https://freesound.org/people/callmethefoo/sounds/744447/ |
| restaurant - trattoria  2.wav | canucklovingbrit | CC0-1.0 | room_loud | https://freesound.org/people/canucklovingbrit/sounds/478137/ |
| Test-Blowing Xvive 1-R | CAT-FOX_ALEX | CC0-1.0 | blow_close | https://freesound.org/people/CAT-FOX_ALEX/sounds/867047/ |
| Blowing into mic (LOUD) | cb9382 | CC0-1.0 | blow_close | https://freesound.org/people/cb9382/sounds/875162/ |
| Room Tone at midnight.m4a | ciccarelli | CC0-1.0 | room_quiet | https://freesound.org/people/ciccarelli/sounds/569010/ |
| Old Men Shh.wav | cmilo1269 | CC0-1.0 | shh | https://freesound.org/people/cmilo1269/sounds/491965/ |
| air over mic.wav | cognito%20perceptu | CC0-1.0 | wind | https://freesound.org/people/cognito%20perceptu/sounds/20108/ |
| sh sound effect (voice shh) | connerdrake98 | CC0-1.0 | shh | https://freesound.org/people/connerdrake98/sounds/701175/ |
| INT Bedroom tone 1.wav | deleted_user_2104797 | CC0-1.0 | room_quiet | https://freesound.org/people/deleted_user_2104797/sounds/164735/ |
| Blow.wav | deleted_user_2104797 | CC0-1.0 | blow_far | https://freesound.org/people/deleted_user_2104797/sounds/166126/ |
| Fan 1.mp3 | denstoltejyde | CC0-1.0 | fan | https://freesound.org/people/denstoltejyde/sounds/553745/ |
| friction wind with the microphone | dianser72 | CC0-1.0 | wind | https://freesound.org/people/dianser72/sounds/152980/ |
| PhoneTaps.wav | djf54 | CC0-1.0 | tap | https://freesound.org/people/djf54/sounds/469297/ |
| blow_4 | Dragon20C | CC0-1.0 | blow_close | https://freesound.org/people/Dragon20C/sounds/803296/ |
| Happy-Birthday-too-you-Littile girls_01.mp3 | edranil | CC0-1.0 | singing | https://freesound.org/people/edranil/sounds/338178/ |
| sssh.wav | elliedixon | CC0-1.0 | shh | https://freesound.org/people/elliedixon/sounds/418370/ |
| blow_on_mic | EthansSounds | CC0-1.0 | blow_close | https://freesound.org/people/EthansSounds/sounds/727945/ |
| Whisper1 | EvaMusik | CC0-1.0 | whisper | https://freesound.org/people/EvaMusik/sounds/832742/ |
| Whisper2 | EvaMusik | CC0-1.0 | whisper | https://freesound.org/people/EvaMusik/sounds/832743/ |
| Blowing on Microphone | evanmack01 | CC0-1.0 | blow_close | https://freesound.org/people/evanmack01/sounds/198452/ |
| DIMSUM_RESTAURANT | eyeseefilm | CC0-1.0 | room_loud | https://freesound.org/people/eyeseefilm/sounds/736754/ |
| Wind blowing and shaking a cypress tree with gust of wind, microphone near the branches, muffled air and road traffic at times in a field in New Mexico | felix.blume | CC0-1.0 | wind | https://freesound.org/people/felix.blume/sounds/655510/ |
| Wind blowing loudly in the countryside with gust of wind at times, muffled air and a bird singing softly recorded in the field in Dumas, Texas | felix.blume | CC0-1.0 | wind | https://freesound.org/people/felix.blume/sounds/664252/ |
| iPhone taps.aif | figgy78 | CC0-1.0 | tap | https://freesound.org/people/figgy78/sounds/171424/ |
| iPhone unlock and lock | Firecat_the_potato_YT | CC0-1.0 | tap | https://freesound.org/people/Firecat_the_potato_YT/sounds/544371/ |
| An old radio playing in a Sri Lankan Sewing factory | florianreichelt | CC0-1.0 | music | https://freesound.org/people/florianreichelt/sounds/423446/ |
| large indoor fan on low - 1 | FOSSarts | CC0-1.0 | fan | https://freesound.org/people/FOSSarts/sounds/761929/ |
| Laughing 005.wav | frenkfurth | CC0-1.0 | laugh | https://freesound.org/people/frenkfurth/sounds/650912/ |
| Coughing 001.wav | frenkfurth | CC0-1.0 | cough | https://freesound.org/people/frenkfurth/sounds/650914/ |
| Four_Voices_Whispering_6.wav | geoneo0 | CC0-1.0 | whisper | https://freesound.org/people/geoneo0/sounds/193812/ |
| male speech | germanio | CC0-1.0 | speech | https://freesound.org/people/germanio/sounds/369908/ |
| whispering male | germanio | CC0-1.0 | whisper | https://freesound.org/people/germanio/sounds/369913/ |
| Fan (heating) | giddster | CC0-1.0 | fan | https://freesound.org/people/giddster/sounds/437343/ |
| Small group talking at lunch.m4a | guyburns | CC0-1.0 | speech | https://freesound.org/people/guyburns/sounds/434596/ |
| G1_radio.mp3 | Iamgiorgio | CC0-1.0 | music | https://freesound.org/people/Iamgiorgio/sounds/371779/ |
| Candle blow.wav | JacobEmanuelMadrid | CC0-1.0 | blow_far | https://freesound.org/people/JacobEmanuelMadrid/sounds/656818/ |
| fan.mp3 | Jadester64 | CC0-1.0 | fan | https://freesound.org/people/Jadester64/sounds/370742/ |
| Finger Tapping Phone | jentlemen | CC0-1.0 | tap | https://freesound.org/people/jentlemen/sounds/704862/ |
| computer fan.wav | jimmyfisher | CC0-1.0 | fan | https://freesound.org/people/jimmyfisher/sounds/410290/ |
| SHHHH SHHH Shush sound | JohnsonBrandEditing | CC0-1.0 | shh | https://freesound.org/people/JohnsonBrandEditing/sounds/243374/ |
| Wind blowing on a microphone | JoMungus | CC0-1.0 | wind | https://freesound.org/people/JoMungus/sounds/718030/ |
| Air Conditioner with rattle.wav | jptalty | CC0-1.0 | fan | https://freesound.org/people/jptalty/sounds/573034/ |
| Blowing on a candle.wav | jptalty | CC0-1.0 | blow_far | https://freesound.org/people/jptalty/sounds/573035/ |
| 1 shhh.wav.wav | Julalvr | CC0-1.0 | shh | https://freesound.org/people/Julalvr/sounds/429881/ |
| JM_AMB_Room Tone 01_MONO | Julien_Matthey | CC0-1.0 | room_quiet | https://freesound.org/people/Julien_Matthey/sounds/837886/ |
| Woman laugh | Kalibrk | CC0-1.0 | laugh | https://freesound.org/people/Kalibrk/sounds/433921/ |
| Picking up cellphone from table | khenshom | CC0-1.0 | tap | https://freesound.org/people/khenshom/sounds/687140/ |
| 20090619 kijjaz - Contruction Site Radio 02.wav | kijjaz | CC0-1.0 | music | https://freesound.org/people/kijjaz/sounds/74504/ |
| Kyrrah's Laugh.wav | kwhite98 | CC0-1.0 | laugh | https://freesound.org/people/kwhite98/sounds/389594/ |
| room tone small room quiet +distant kitchen activity plates pans wiping Casablanca, Morocco MS.wav | kyles | CC0-1.0 | room_quiet | https://freesound.org/people/kyles/sounds/451104/ |
| room tone quiet low ceiling cellar unfinished basement drips and light water pipe hiss +some concrete shoe grit.flac | kyles | CC0-1.0 | room_quiet | https://freesound.org/people/kyles/sounds/454170/ |
| room tone small space quiet.flac | kyles | CC0-1.0 | room_quiet | https://freesound.org/people/kyles/sounds/637808/ |
| Blow-On-Mic_Wind.wav | LamaMakesMusic | CC0-1.0 | blow_close | https://freesound.org/people/LamaMakesMusic/sounds/403623/ |
| voicemail-194.m4a | leejere | CC0-1.0 | singing | https://freesound.org/people/leejere/sounds/625246/ |
| Room Tone In An Apartment Living Room 2 | leonelmail | CC0-1.0 | room_quiet | https://freesound.org/people/leonelmail/sounds/329533/ |
| Roomtone Bedroom Yew | leonelmail | CC0-1.0 | room_quiet | https://freesound.org/people/leonelmail/sounds/329569/ |
| Roomtone Bedroom Small Quiet | leonelmail | CC0-1.0 | room_quiet | https://freesound.org/people/leonelmail/sounds/427838/ |
| A quiet bedroom room tone with an ambient background | leonelmail | CC0-1.0 | room_quiet | https://freesound.org/people/leonelmail/sounds/579571/ |
| Ceiling Fan (Indoor).wav | liferecorded_archive | CC0-1.0 | fan | https://freesound.org/people/liferecorded_archive/sounds/345230/ |
| (OS) Shhhhhhh | loti1134 | CC0-1.0 | shh | https://freesound.org/people/loti1134/sounds/735706/ |
| phone tapping | loucas_st_jacques | CC0-1.0 | tap | https://freesound.org/people/loucas_st_jacques/sounds/850807/ |
| Shhh1.wav | luisa115 | CC0-1.0 | shh | https://freesound.org/people/luisa115/sounds/412673/ |
| Strong wind directly on a microphone | macdaddyno1 | CC0-1.0 | wind | https://freesound.org/people/macdaddyno1/sounds/382591/ |
| Coughs Unprocessed | midwestdocumentary | CC0-1.0 | cough | https://freesound.org/people/midwestdocumentary/sounds/722623/ |
| short_hard_blow.wav | Mikes-MultiMedia | CC0-1.0 | blow_close | https://freesound.org/people/Mikes-MultiMedia/sounds/671503/ |
| Air Conditioner on a Camping place | mirko111 | CC0-1.0 | fan | https://freesound.org/people/mirko111/sounds/483573/ |
| Fan_01.wav | moai15 | CC0-1.0 | fan | https://freesound.org/people/moai15/sounds/336387/ |
| Singing Scale - A Major | mooncubedesign | CC0-1.0 | singing | https://freesound.org/people/mooncubedesign/sounds/442571/ |
| group talking.wav | myak12 | CC0-1.0 | speech | https://freesound.org/people/myak12/sounds/411542/ |
| Restaurant ambience chatter | mycompasstv | CC0-1.0 | room_loud | https://freesound.org/people/mycompasstv/sounds/474740/ |
| ambience_bar-restaurant-friday-night-gringos-y-mariachis.wav | newagesoup | CC0-1.0 | room_loud | https://freesound.org/people/newagesoup/sounds/342368/ |
| Whispers | Nicolas4677 | CC0-1.0 | whisper | https://freesound.org/people/Nicolas4677/sounds/446580/ |
| Cough (3) | OwlStorm | CC0-1.0 | cough | https://freesound.org/people/OwlStorm/sounds/151217/ |
| Shush! | OwlStorm | CC0-1.0 | shh | https://freesound.org/people/OwlStorm/sounds/151224/ |
| Phone Handling | passerkirbius | CC0-1.0 | tap | https://freesound.org/people/passerkirbius/sounds/486110/ |
| Happy Bithday in dining room.WAV | phonoflora | CC0-1.0 | singing | https://freesound.org/people/phonoflora/sounds/500145/ |
| People talking at cafe ambience | priesjensen | CC0-1.0 | room_loud | https://freesound.org/people/priesjensen/sounds/482990/ |
| room tone_M24 | pushkin | CC0-1.0 | room_quiet | https://freesound.org/people/pushkin/sounds/146435/ |
| SHH.wav | QUARTETOFANTASTICO | CC0-1.0 | shh | https://freesound.org/people/QUARTETOFANTASTICO/sounds/431140/ |
| Telephone Handling | qubodup | CC0-1.0 | tap | https://freesound.org/people/qubodup/sounds/222510/ |
| Tapping the Microphone | qubodup | CC0-1.0 | tap | https://freesound.org/people/qubodup/sounds/741035/ |
| Strong Double Cough | qubodup | CC0-1.0 | cough | https://freesound.org/people/qubodup/sounds/743360/ |
| Yea Right Short Laugh Low Quality | qubodup | CC0-1.0 | laugh | https://freesound.org/people/qubodup/sounds/857085/ |
| Radio in Boots.wav | rabertfergo | CC0-1.0 | music | https://freesound.org/people/rabertfergo/sounds/671542/ |
| Bathroom fan | RCSound99 | CC0-1.0 | fan | https://freesound.org/people/RCSound99/sounds/651209/ |
| laugh oh god3.wav | Reitanna | CC0-1.0 | laugh | https://freesound.org/people/Reitanna/sounds/241505/ |
| blowing out candle.wav | Reitanna | CC0-1.0 | blow_far | https://freesound.org/people/Reitanna/sounds/242867/ |
| Nose Snorting and Laughter.wav | RutgerMuller | CC0-1.0 | laugh | https://freesound.org/people/RutgerMuller/sounds/50917/ |
| Various short blows/puffs of air from male mouth | rykenn | CC0-1.0 | blow_close | https://freesound.org/people/rykenn/sounds/432170/ |
| (Rubbish) Deep exhale in mic | Sadiquecat | CC0-1.0 | blow_close | https://freesound.org/people/Sadiquecat/sounds/812294/ |
| 250714_22h29 Albi Place du petit poulain - Joyeux anniversaire | Sadiquecat | CC0-1.0 | singing | https://freesound.org/people/Sadiquecat/sounds/816120/ |
| Blowing - Dji-Mic3 | Sadiquecat | CC0-1.0 | blow_close | https://freesound.org/people/Sadiquecat/sounds/831946/ |
| MaleSpeechSample | shawn200110 | CC0-1.0 | speech | https://freesound.org/people/shawn200110/sounds/805918/ |
| laugh.mp3 | smartxxd | CC0-1.0 | laugh | https://freesound.org/people/smartxxd/sounds/244526/ |
| Soplido [Blow] | SmirnoffLulo | CC0-1.0 | blow_close | https://freesound.org/people/SmirnoffLulo/sounds/585864/ |
| Air Conditioner | sonically_sound | CC0-1.0 | fan | https://freesound.org/people/sonically_sound/sounds/625224/ |
| hush 1.mp3 | sotanobi | CC0-1.0 | shh | https://freesound.org/people/sotanobi/sounds/700250/ |
| SFX-AC,Air Conditioner Hum | soundandmelodies | CC0-1.0 | fan | https://freesound.org/people/soundandmelodies/sounds/776264/ |
| 20131113_Coughing_ZoomH2nXY.wav | Soundscape_Leuphana | CC0-1.0 | cough | https://freesound.org/people/Soundscape_Leuphana/sounds/210010/ |
| ambience - restaurant.WAV | soundtracvkradio | CC0-1.0 | room_loud | https://freesound.org/people/soundtracvkradio/sounds/394678/ |
| Gerard singing under a bridge | SoundWithGoza | CC0-1.0 | singing | https://freesound.org/people/SoundWithGoza/sounds/853098/ |
| Flip Phone Handling.wav | SpliceSound | CC0-1.0 | tap | https://freesound.org/people/SpliceSound/sounds/148901/ |
| Restuarant Ambience.wav | Spyboticer | CC0-1.0 | room_loud | https://freesound.org/people/Spyboticer/sounds/407195/ |
| Hotel Fan.m4a | stryker2246 | CC0-1.0 | fan | https://freesound.org/people/stryker2246/sounds/608940/ |
| Bustling Cafe Ambience | Talitha5 | CC0-1.0 | room_loud | https://freesound.org/people/Talitha5/sounds/509950/ |
| Child_laughing.wav | Teumova | CC0-1.0 | laugh | https://freesound.org/people/Teumova/sounds/439667/ |
| Blowing Out Candle_more airy.wav | tlcolbe | CC0-1.0 | blow_far | https://freesound.org/people/tlcolbe/sounds/406648/ |
| shh... | Tommi3426 | CC0-1.0 | shh | https://freesound.org/people/Tommi3426/sounds/432599/ |
| Cafe/Coffee shop | Ultra-Edward | CC0-1.0 | room_loud | https://freesound.org/people/Ultra-Edward/sounds/823831/ |
| Electric Fan 01 | unfa | CC0-1.0 | fan | https://freesound.org/people/unfa/sounds/170870/ |
| Scroll and Tap Foley - Touch Screen Phone or Tablet | UnplugTheFridge | CC0-1.0 | tap | https://freesound.org/people/UnplugTheFridge/sounds/531501/ |
| Whistling And Fluttering Wind Between Buildings | vazdaz | CC0-1.0 | wind | https://freesound.org/people/vazdaz/sounds/787541/ |
| Room tone Medium living room Apartment suburbia wood floor edlarez vsnr.wav | visionear | CC0-1.0 | room_quiet | https://freesound.org/people/visionear/sounds/565536/ |
| Puff blow 01.MP3 | VKProduktion | CC0-1.0 | blow_close | https://freesound.org/people/VKProduktion/sounds/215850/ |
| happybirthday.wav | vumseplutten1709 | CC0-1.0 | singing | https://freesound.org/people/vumseplutten1709/sounds/245781/ |
| happybirthday2.wav | vumseplutten1709 | CC0-1.0 | singing | https://freesound.org/people/vumseplutten1709/sounds/322438/ |
| voice5.wav | vumseplutten1709 | CC0-1.0 | singing | https://freesound.org/people/vumseplutten1709/sounds/405560/ |
| HAPPY BIRTHDAY TO YOU.mp3 | WKG-518 | CC0-1.0 | singing | https://freesound.org/people/WKG-518/sounds/574342/ |
| cafe-ambience.m4a | wolfdoctor | CC0-1.0 | room_loud | https://freesound.org/people/wolfdoctor/sounds/516435/ |
| hard shhhhh.mp3 | yacinknn | CC0-1.0 | shh | https://freesound.org/people/yacinknn/sounds/420649/ |
| Blow air short 2 | yehdawgo | CC0-1.0 | blow_close | https://freesound.org/people/yehdawgo/sounds/720065/ |
| Blow air short | yehdawgo | CC0-1.0 | blow_close | https://freesound.org/people/yehdawgo/sounds/720066/ |
| Blowing air long | yehdawgo | CC0-1.0 | blow_close | https://freesound.org/people/yehdawgo/sounds/720067/ |
| Ceiling Fan Wind.WAV | zach_ramirez | CC0-1.0 | fan | https://freesound.org/people/zach_ramirez/sounds/572941/ |
