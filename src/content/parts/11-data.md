## Data on tape: from mainframes to the cloud

**The short version:** Computers started writing data to tape in 1951 and never fully stopped: the half-inch reels of the mainframe era became cartridges, and the biggest LTO-10 cartridge holds 40 TB before compression.[^vid-chm-tape1951][^vid-lto-10] Home computers of the late 1970s and 1980s loaded programs from ordinary audio cassettes. Today CERN keeps most of its collider data on tape, Google has restored Gmail from it, and cloud archive services price themselves against it: a cartridge is cheap to keep, draws no power on a shelf and cannot be reached by a bad software push.[^vidx-byte-kc][^vid-cern-eb][^vid-gmail][^vid-aws-blog] LTO shipped 176.5 exabytes of capacity in 2024 and 160.3 in 2025.[^vid-bw-2024][^vid-bw-2025]

### What was the first computer tape drive?

The first was the UNISERVO, introduced in 1951 for the UNIVAC I, and its tape was metal: half-inch plated phosphor-bronze, written at 128 bits per inch, with a transfer rate of 7,200 characters per second.[^vid-chm-tape1951] It replaced punched cards as the machine's input and output.[^vid-chm-tape1951] Engineers had started adapting magnetic audio tape for digital recording in the late 1940s.[^vid-chm-tape1951]

IBM went with oxide-coated tape, made to its specification by 3M, and its drives moved it at 100 to 200 inches per second, using vacuum columns designed by Weidenhammer and Buslik to buffer a loop of slack so the tape would not snap when it started and stopped.[^vid-chm-tape1951] The IBM Model 726, announced in 1952 for the IBM 701, rented for $850 a month and stored 2 million digits on an 8-inch reel.[^vid-chm-tape1951] Weidenhammer's vacuum-column patent was filed on July 13, 1954, and issued on May 14, 1957.[^vid-chm-tape1951]

### What were 7-track and 9-track tape?

Nine-track tape was the half-inch reel format IBM introduced in 1964 with the System/360, replacing 7-track; it carried eight data tracks and one parity track.[^vid-sn-9track] It stayed in use for more than 30 years.[^vid-sn-9track]

| Density | Approximate capacity per 2,400-foot reel |
|---|---|
| 800 cpi | 20 MB |
| 1,600 cpi | 40 MB |
| 6,250 cpi | 140 MB |

Source for the table: StorageNewsletter.[^vid-sn-9track]

Tape production for the format ended in 2002 and drive production in 2003.[^vid-sn-9track]

The format it replaced went back to IBM's first drives. Those half-inch tapes carried seven tracks, six for data and one for error checking; the drive sold with the IBM 701 recorded 100 characters per inch, and the Model 727 that followed managed 200 at 75 inches per second.[^vidx-columbia-701]

### How did home computers load programs from cassette?

Home computers loaded programs from ordinary audio cassettes by turning bits into tones and back again. In November 1975 BYTE magazine gathered 18 people in Kansas City, among them Bill Gates, Lee Felsenstein, Ed Roberts and Hal Chamberlin, to agree on a format for "inexpensive consumer quality audio cassette drives."[^vidx-byte-kc] The result, the Kansas City standard, wrote a one as eight cycles at 2400 Hz and a zero as four cycles at 1200 Hz, at up to 300 baud; BYTE published it in February 1976.[^vidx-byte-kc]

Commodore built a dedicated recorder, the 1530 Datasette, for the PET, VIC-20 and C64; the computer sent digital signals and the unit itself turned them into audio frequencies.[^vid-cch-datasette] Sinclair Research's ZX Spectrum, introduced in August 1982, gave Sinclair "market dominance in the UK in the early 1980s,"[^vid-scim-spectrum] and it needed no special deck: its manual said most cassette recorders would do, and that cheap portable mono ones were "at least as good as expensive stereo ones."[^vidx-zx-manual]

### Why did loading a ZX Spectrum game sound like that?

The noise was the data itself, played as audio. A Spectrum recording started with a steady pilot tone, then a short header carrying the program's name, type and length, then the long data block, each block closed with a checksum.[^vid-snc-loading] The nominal rate was about 1,500 baud, so a big game took several minutes.[^vid-snc-loading] The screen border followed the signal: red and pale blue stripes during the lead-in, blue and yellow during data.[^vidx-zx-manual] A missed block or a bad checksum produced "R Tape loading error."[^vid-snc-loading][^vidx-zx-manual] Commercial loaders such as Speedlock, first used on Ocean's Daley Thompson's Decathlon in late 1984, loaded about one and a half times faster and doubled as copy protection.[^vid-snc-loading]

### Could you really download software from the radio?

In the Netherlands you could. In the 1980s Dutch public radio, NOS, broadcast BASIC programs in a format called BASICODE.[^vid-uva-basicode] Listeners ran a cable from the radio's audio output to the computer's cassette input, and a converter program written for each make of machine decoded the signal.[^vid-uva-basicode] A later "Best of Basicode" CD holds 60 of the programs, about 20 kB each.[^vid-uva-basicode] For more on what went out over the air, see [the radio guide](https://airwaves.cold.fyi/).

### What replaced the big reels?

Cartridges replaced the reels. One line began with Digital Equipment's TK50 drive in 1984, which used a 94 MB cartridge called CompacTape; engineer Fred Hertrick developed the Digital Linear Tape behind it.[^vid-chm-1997] Quantum bought the DLT business in 1994 and sold Super DLT cartridges of 20 GB and up into the early 2000s.[^vid-chm-1997]

Audio hardware supplied another branch. In 1989 Hewlett-Packard announced its 35450A Digital Data Storage drive, built around a Sony mechanism taken from audio DAT recorders, writing 1.3 GB to a 4mm helical-scan cartridge.[^vid-sn-dds] HP sold it to equipment makers at $1,950 each in lots of 1,000, and a cartridge cost about $10.[^vid-sn-dds]

### What is LTO, and how much does an LTO tape hold?

LTO, Linear Tape-Open, is the cartridge standard that HP, IBM and Seagate announced in 1997, and its latest generation, LTO-10, holds 30 TB or 40 TB natively.[^vid-chm-1997][^vid-lto-10] IBM announced the first LTO drive, the StorageSmart Ultrium, on October 27, 1999: 100 GB per cartridge at 15 MB per second, with drives at roughly $4,500 to $7,500.[^vidx-rcp-lto][^vid-heise-lto] The LTO Program released the LTO-10 specification in August 2025 at 30 TB native, and a 40 TB cartridge followed in early 2026.[^vidx-lto-10-spec][^vid-bw-2025]

| Generation | Native capacity | Compressed |
|---|---|---|
| LTO-3 | 400 GB | 800 GB |
| LTO-4 | 800 GB | 1,600 GB |
| LTO-5 | 1.5 TB | 3 TB |
| LTO-6 | 2.5 TB | 6.25 TB |
| LTO-7 | 6 TB | 15 TB |
| LTO-8 | 12 TB | 30 TB |
| LTO-9 | 18 TB | 45 TB |
| LTO-10 | 30 TB or 40 TB | 75 TB or 100 TB |

Sources for the table: IBM and the LTO Program.[^vid-ibm-ltocaps][^vid-lto-10]

The 40 TB LTO-10 cartridge uses an Aramid base film, which allows a thinner tape and more of it in the same shell; both LTO-10 cartridges use strontium-doped barium ferrite particles and 15,104 data tracks, against 8,960 on LTO-9.[^vid-lto-10] A full-height drive writes 400 MB per second native.[^vid-lto-10] LTO-10 drives do not read or write older generations.[^vid-lto-10] Seagate's tape business went to Quantum, and with Quantum and HP no longer building drives, IBM is the last drive maker.[^vid-heise-lto] The LTFS format, added in 2010, lets a tape show up like a disk with files and folders.[^vid-chm-1997]

### Is tape storage growing or shrinking?

Tape storage is growing over the long run but dipped in 2025. The LTO Program's makers reported a record 176.5 exabytes of compressed capacity shipped in 2024, up 15.4% on 2023.[^vid-bw-2024] Quantum's Bruno Hald called it "a new growth record for the fourth year in a row."[^vid-bw-2024] Shipments then fell 9% to 160.3 exabytes in 2025, before rising 57% year over year in the first quarter of 2026.[^vid-bw-2025] Analyst Tom Coughlin said "the evolving international trade environment contributed to more cautious purchasing behavior."[^vid-bw-2025] The program credits the rebound to LTO-9, the early ramp of LTO-10, the 40 TB cartridge released in early 2026, and AI and archive demand.[^vid-bw-2025]

The lab is well ahead of the shelf. On December 16, 2020, IBM and Fujifilm announced 317 gigabits per square inch on a prototype strontium ferrite tape, about 27 times the density of commercial drives then, enough for about 580 TB on one cartridge.[^vid-ibm-record] It was IBM's sixth tape record since 2006.[^vid-ibm-record]

### Who still uses tape?

CERN does, and so does Google. On December 17, 2025, CERN announced it had stored one exabyte of experimental data from the Large Hadron Collider, mostly on magnetic tape, occupying about 60,000 tapes.[^vid-cern-eb] Jakub Mościcki, who leads its storage group, said the exabyte is "only 10% of what we will have to store and process in the next 10 years."[^vid-cern-eb] CERN keeps copying the archive onto newer, denser tape as it goes.[^vid-cern-storage]

Cloud archive tiers are pitched against tape. When Amazon launched S3 Glacier Deep Archive on March 27, 2019, it called the class "competitive with off-premises tape archival services" and said customers no longer needed "expensive and finicky tape drives."[^vid-aws-blog] AWS describes Deep Archive as "the lowest-cost storage option in AWS," with standard retrieval within 12 hours and a 180-day minimum.[^vid-aws-docs] Google's Archive storage class has a 365-day minimum and returns data within milliseconds.[^vidx-gcp-archive] Microsoft's Azure archive tier is offline, with a 180-day minimum and up to 15 hours to bring data back.[^vidx-azure-archive] None of the three publishes what media its archive tier runs on.

Google has been specific about its own tape. In February 2011 a storage software update hit about 0.02% of Gmail users, and Google restored their mail from tape.[^vid-gmail] Ben Treynor, the Google engineering vice president in charge of site reliability, wrote: "Since the tapes are offline, they're protected from such software bugs."[^vid-gmail] Restoring took hours rather than milliseconds.[^vid-gmail] IBM cites the same incident, and calls the disconnected cartridge an "airgap" against attacks.[^vid-ibm-record]

### Why is tape still the cheapest way to keep cold data?

Tape is cheap for cold data because a cartridge on a shelf draws no power and lasts longer between replacements than a spinning disk. Storage consultant Brad Johns, using Fujifilm's cost tool, put storing 100 petabytes at $17,707,468 on hard disk and $9,476,339 with 60% of it on tape.[^vid-ieee-climate] IEEE Spectrum gives about 2.55 kg of CO2 per terabyte per year for a hard disk against about 0.07 kg for LTO-9 tape, based on Seagate and Fujifilm estimates; disks last about five years and tape is replaced about every ten.[^vid-ieee-climate]

### Did NASA really erase the Apollo 11 tapes?

Probably, according to NASA's own search. The original moonwalk tapes were 1-inch telemetry reels recorded at the Goldstone, Honeysuckle Creek and Parkes tracking stations, about 45 in all, which went to Goddard and then to a federal records center in Suitland, Maryland.[^vid-nasa-apollo] Goddard withdrew 42,996 boxes of magnetic tape from that center between 1981 and 1983, during a NASA-wide shortage of 1-inch tape.[^vid-nasa-apollo] Its report concluded the Apollo 11 reels were likely "degaussed, recertified, and reused."[^vid-nasa-apollo] Engineer Dick Nafzger told NPR, "I don't think anyone in the NASA organization did anything wrong."[^vid-npr-apollo] The restored footage came from CBS News broadcast tapes, kinescopes at Johnson Space Center and material from Australia, cleaned up by Lowry Digital.[^vid-nasa-apollo]
