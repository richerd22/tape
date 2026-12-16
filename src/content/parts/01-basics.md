## How magnetic tape works

**The short version:** Magnetic tape is a thin plastic ribbon coated with tiny magnetic particles, and a tape recorder writes sound onto it by turning the audio signal into a changing magnetic field at a small gap in the record head. Played back, the magnetized tape induces a voltage in another head, and everything that decides how good it sounds - tape speed, track width, bias, noise reduction, head alignment - comes down to how cleanly that magnetic pattern gets laid down and read back.

### What is magnetic tape actually made of?

Audio tape is a plastic ribbon with a layer of magnetic material glued to one side.[^mag-ccrma] The magnetic coating is most commonly finely ground iron oxide, though chromium dioxide and barium ferrite have also been used.[^mag-ccrma] Iron oxide was common enough that people took to calling tape a "ribbon of rust."[^mag-hyperhead]

A late-model professional tape has three layers: a polyester base about 35 microns thick, a magnetic coating of about 15 microns on the front, and a thin back coating that cuts friction and bleeds off static.[^mag-ccrma] The particles are needle-shaped and roughly 0.5 by 0.1 microns.[^mag-ccrma] The National Archives describes the same stack more simply as a base layer, a binding layer and sometimes a carbon-based back coat.[^mag-nara]

The binder is the glue that holds the particles to the base, lubricates the tape and keeps its surface smooth enough to spare the heads.[^mag-ccrma] It is also the part most likely to fail and leave a tape unplayable.[^mag-ccrma] Manufacturers sometimes treated their binder formulas as trade secrets.[^mag-nara]

The base has changed over the decades, which matters to anyone sorting a shoebox of old reels.

| Base | Years in use | What to know |
|---|---|---|
| Paper | First tapes, late 1920s | Fritz Pfleumer's original tape used iron particles glued to paper.[^mag-engel] |
| Cellulose acetate | 1930s-1970s | Breaks cleanly instead of stretching; can dry out and smell of vinegar.[^mag-nara][^mag-engel] |
| PVC | 1940s-early 1970s | Inexpensive and not widely used.[^mag-nara] |
| Polyester (Mylar, PET) | Early 1950s-present | Durable and chemically stable; the norm by the 1970s.[^mag-nara] |

Modern tapes have moved on to bases such as PEN and aramid, a Kevlar-like material.[^mag-chmmagneto]

### How does a tape recorder write sound onto tape?

The record head turns an electrical signal into a magnetic field, and the tape carries away a pattern of magnetization as it passes.[^mag-ccrma] The head is a ring-shaped core of magnetically permeable metal with a coil of wire wound around it and a tiny gap where it touches the tape.[^mag-ccrma] Because the gap resists magnetic flux, the field takes the easier path through the tape's coating.[^mag-ccrma] The actual recording happens at the trailing edge of the gap, where the field weakens and the pattern is left behind.[^mag-ccrma]

Eduard Schueller developed the ring head at AEG, patented on December 24, 1933, to replace the pointed heads of steel-tape machines.[^mag-engel]

Nothing physically moves on the tape.[^mag-hyperhead] The particles stay put; only the magnetic polarization of their domains changes.[^mag-ccrma] It isn't linear, either. A weak field does nothing at first, then magnetization rises with the signal, and at high levels the tape runs out of unmagnetized particles and saturates.[^mag-ccrma] Tape also remembers its previous state until a strong enough reverse field rewrites it, a property called hysteresis.[^mag-ccrma]

### What do the erase, record and playback heads each do?

A standard analog recorder has three heads in a row - erase, record and play - each an inch or more from the next.[^mag-ccrma] The erase head comes first and blasts the tape with a strong, high-frequency AC field that scrambles whatever was there before.[^mag-hyper] Its gap is wider than the record head's, so the tape sits in the field longer and erases thoroughly.[^mag-hyper]

The playback head works in reverse: as magnetized tape passes, the changing field induces a voltage in the head's coil.[^mag-hyper] For the same reason, one head can handle both recording and playback.[^mag-hyperhead]

Playback has a built-in tilt.[^mag-hyper] The output depends on how fast the magnetization is changing, so the signal rises by 6 dB for every octave up.[^mag-ccrma] Equalization corrects it, with a boost on the way in and a cut on the way out, which also trims some noise.[^mag-ccrma] The two common equalization standards are NAB and IEC, and a machine is set up with a calibration tape made to one of them.[^mag-ccrma]

There's a ceiling, too. When a recorded wavelength equals the playback gap's length, the head reads nothing at all, which is why high frequencies roll off as wavelengths shrink.[^mag-ccrma]

### What is bias, and why does a tape recorder need it?

Bias is a high-frequency signal mixed in with the audio before it reaches the record head, and it exists to straighten out tape's crooked response to weak signals.[^mag-ccrma] Without it, low-level sound records with heavy distortion around the point where the waveform crosses zero.[^mag-ccrma] A filter called a bias trap keeps it out of the way.[^mag-ccrma]

Setting bias is a trade.[^mag-ccrma] Sensitivity, noise, frequency response and distortion each peak at a different bias level, so an engineer picks the compromise that suits the tape and the job.[^mag-ccrma]

Early recorders used DC bias, a steady current, starting with Valdemar Poulsen's Telegraphone, and the results were noisy and distorted.[^mag-engel] A 1936 Magnetophon with DC bias covered 50 Hz to 5 kHz with under 40 dB of dynamic range.[^mag-engel] When Walter Weber at the German broadcaster RRG made AC bias work in 1940, a public demonstration in Berlin on June 10, 1941, showed 60 dB of dynamic range and response from 50 Hz to 10 kHz.[^mag-engel] How Weber stumbled onto it is [its own story](/reel/).

### Why does faster tape sound better?

Faster tape spreads each second of sound over more tape, which raises output and improves high-frequency response.[^mag-ccrma] Lower speeds lose treble and let more hiss through.[^mag-psap]

| Speed | Typical use |
|---|---|
| 30 ips | Professional studio recorders[^mag-ccrma] |
| 15 ips | Professional studio recorders[^mag-ccrma] |
| 7 1/2 ips | General-purpose reel-to-reel[^mag-ccrma] |
| 3 3/4 ips | General-purpose reel-to-reel; 8-track cartridges[^mag-ccrma][^mag-psap] |
| 1 7/8 ips | Compact cassette[^mag-ccrma] |
| 15/16 ips | Common microcassette speed[^mag-psap] |

The 30 ips standard is a rounding of German practice: Magnetophons ran at 77 cm/s, and Jack Mullin and Bill Palmer called it 30 inches per second, nominally 76.2 cm/s.[^mag-engel] Some cassette recorders offered 3 3/4 ips as an option for better fidelity.[^mag-psap]

The bass has its own quirk.[^mag-ccrma] "Head bump" is a damped ripple in the low-frequency output caused by the limited length of the playback head.[^mag-ccrma] It is likely part of why analog tape gets called punchy.[^mag-ccrma]

### How does track width affect sound quality?

Wider tracks hold more magnetic material and give a stronger signal, so the same tape divided into more tracks gets noisier.[^mag-ccrma] It is possible to fit eight tracks on quarter-inch tape, but with poor fidelity.[^mag-ccrma]

| Format | Approximate width per track |
|---|---|
| 1/4-inch, 2-track mastering | 0.080 inch[^mag-ccrma] |
| 1-inch, 8-track | 0.070 inch[^mag-mmsrmulti] |
| 2-inch, 24-track | 0.037 inch[^mag-ccrma] |
| Compact cassette | 0.021 inch[^mag-ccrma] |

On quarter-inch reels, the common layouts are full track (one track across the whole width), half track, quarter track and four-track.[^mag-nara] Quarter-track stereo runs tracks 1 and 3 one way as side A and tracks 2 and 4 the other way as side B.[^mag-psap] A stereo cassette squeezes four tracks onto tape about an eighth of an inch wide, with tracks 1 and 2 as side A.[^mag-psap]

Matching the playback head to the track layout matters: play a tape on the wrong head configuration and the signal-to-noise ratio suffers.[^mag-nara]

### Where does tape hiss come from?

Tape hiss is the sound of the particles themselves.[^mag-ccrma] The coating is a random scatter of particles and magnetic domains, and the variations in that scatter produce the background noise built into the medium.[^mag-ccrma] Slow speeds and thin tracks make it worse, which is why a cassette hisses more than a studio reel.[^mag-psap][^mag-ccrma]

How quiet can analog tape get? The Ampex ATR-100 series gives a 72 dB signal-to-noise ratio at 30 ips, with response out to 28 kHz within 2 dB.[^mag-ccrma] That figure is measured against the level that produces 3% harmonic distortion, which would be unacceptable in a digital system and is still surprisingly difficult to hear.[^mag-ccrma]

### How does noise reduction like Dolby work?

Noise reduction treats the signal on the way onto the tape and undoes the treatment on the way off, so the hiss added in between gets pushed down.[^mag-ccrma] Systems compress the signal before recording and expand it on playback, sometimes with matching equalization on each side.[^mag-ccrma]

Ray Dolby met Ampex's founder as a teenager, worked there part-time and helped build the first videotape recorder.[^mag-lemdolby] The noise-reduction idea came to him in India, while he was helping record traditional music for UNESCO, and he founded Dolby Laboratories in London in 1965.[^mag-lemdolby] His system ran sound through an encoder on the way in and a decoder on the way out.[^mag-lemdolby] Decca Records was the first label to use it, the year after the founding, and by 1967 RCA, MCA and CBS had followed.[^mag-nihf]

The home version came next.[^magx-dolbychron] Dolby developed B-type noise reduction in 1967 and 1968, and the first consumer product to carry it, the KLH Model 40 open-reel recorder, went on sale in the US in June 1968.[^magx-dolbychron] The first hi-fi cassette recorders with Dolby B, from Advent, Fisher and Harman-Kardon, reached the US in the summer of 1970, and that November Ampex and Decca released the first prerecorded Dolby B cassettes.[^magx-dolbychron]

With quieter, high-output tapes, noise reduction stopped being essential for some pop recording.[^mag-ccrma]

[[MODULE:formats]]

### Why do tape heads need alignment?

The head gaps have to line up exactly with the tracks already on the tape, or the recording will not play back properly.[^mag-ccrma] Alignment has three dimensions: zenith keeps the head face parallel to the tape, azimuth keeps the gaps perpendicular to the tape's travel, and height keeps the gaps level with the tracks.[^mag-ccrma] Azimuth is the one that gets adjusted often, especially when a tape recorded on one machine is played on another.[^mag-ccrma]

Engineers set it with a calibration tape carrying test tones across the full width.[^mag-ccrma] One method feeds the two outermost tracks to an X-Y oscilloscope, which shows a 45-degree line when azimuth is right.[^mag-ccrma]

The transport matters as much as the heads.[^mag-ccrma] Because playback depends on how fast the flux changes, the tape must cross the heads at a constant speed and tension from the first inch to the last.[^mag-ccrma] A capstan, usually with a pinch roller clamping the tape against it, pulls the tape past the heads, and when speed drifts you hear it as wow and flutter.[^mag-ccrma] Eight-track cartridges show what happens when alignment slips: their heads often drift out of line, and echoes of the adjacent tracks bleed into playback.[^mag-psap]
