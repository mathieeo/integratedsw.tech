/* ============================================================================
   Integrated Software Technologies — the app catalog (single source of truth)
   Used by the browser (assets/app.js, enhance.js) AND the static-site generator
   (build.js). Edit apps here. Each app's `slug` is its /apps/<slug>/ URL.
   TO EDIT LINKS: set `store` (App Store URL); leave "" + status:"soon" for WIP.
   `points`: three [title, line] highlights shown on the app page under the lead sentence
   (build.js aboutBlock); only claim what the app on the App Store does today.
   ============================================================================ */
const APPS = [
  // privacy:"/x-privacy.html" → the app's policy is a hand-maintained page whose URL is in its App Store listing;
  // build.js links to it and generates no /apps/<slug>/privacy/ page.
  { name:"Satisfy Lab", cat:"Entertainment", accent:"#e255c9", icon:"SatisfyLab", key:"satisfylab", slug:"satisfylab", shots:6, ads:true,
    privacy:"/bouncelab-privacy.html",
    desc:"Watch, tap, tilt and pick a winner in 100 hypnotic physics sims. Every run plays out differently.",
    long:"Satisfy Lab is a pocket lab of 100 satisfying physics simulations. Balls multiply, walls close in, rings shatter and shapes grow until they fill the screen, and because the physics runs live instead of replaying a clip, no two runs are the same. Pick Your Winner races ask you to choose a colour before the start and keep a streak of right calls. Tap, drag, hold, tilt or shake to join in, or lean back with autoplay, which moves from sim to sim on its own with a sleep timer. Every sound is a real recording. Satisfy Lab is free to play: non-personalised ads appear only between sims, never during one, and a single in-app purchase removes them for good. No account and no tracking.",
    points:[["100 live physics sims", "Balls multiply, walls close in and rings shatter. Nothing is a replayed clip."], ["Pick Your Winner", "Choose a colour before the race starts and keep a streak of right calls."], ["Lean back", "Autoplay moves from sim to sim on its own, with a sleep timer."]],
    store:"https://apps.apple.com/us/app/id6831760060", github:"" },
  { name:"Drop & Count", cat:"Health & Fitness", accent:"#fb8a3c", icon:"DropCount", key:"dropcount", slug:"dropcount", shots:5,
    privacy:"/dropcount-privacy.html",
    desc:"Put your phone on the floor, drop, and every push-up counts itself. No tapping, no wearables.",
    long:"Drop & Count is a hands-free push-up counter. Set your iPhone on the floor under your chest, screen up, and start: on iPhones with Face ID the TrueDepth camera measures the distance to your face, on the device, and counts every rep, while other iPhones count with the proximity sensor or a tap. Set a daily goal and keep your streak, follow a program such as 100 a day in six weeks, test your max, and rest between sets with the built-in timer. Reminders only nudge you while the day's goal is still open, a Live Activity keeps your reps and the rest timer on the Lock Screen, a widget shows the day at a glance, and finished workouts can be saved to Apple Health. No account, no ads, no tracking, and no data collected: everything stays on your iPhone.",
    points:[["Counts by itself", "Phone on the floor, screen up. Every push-up is counted without a tap."], ["Goals, streaks and programs", "A daily goal, a max test and plans such as 100 a day in six weeks."], ["Stays on your iPhone", "No account, no ads, no tracking. Face distance is measured on the device."]],
    store:"https://apps.apple.com/us/app/id6831778782", github:"" },
  { name:"Rotor", cat:"Utilities", accent:"#4db8d9", icon:"Rotor", key:"rotor", slug:"rotor", shots:5,
    desc:"Hold your phone against a motor and read real vibration, graded against ISO 20816.",
    long:"Rotor turns your iPhone into a working vibration analyser. Hold it against a running motor, pump, fan or gearbox and read the overall velocity in mm/s RMS, graded A to D against ISO 20816 with the machine class cited. Then it names the fault and shows you why: unbalance, misalignment, looseness, blade and vane pass, gear mesh with sidebands, belt defects and electrical faults at twice line frequency, each quoting the lines it came from and the specific next step. Acceleration is integrated to velocity in the frequency domain rather than cumulative-summed in the time domain, and the graded overall is Parseval-exact, which is why the numbers hold up. A built-in self-test runs a signal whose answer is known analytically and shows measured against expected. Log readings and the trend line shows a machine crossing out of green over months, compared against its own baseline. Envelope demodulation names a failing bearing, and single and two plane field balancing solves the correction weight and angle. Rotor is also honest about the limits: the built-in accelerometer reaches about 100 Hz, and the app says so at the moment it matters instead of letting a flat spectrum look like a healthy bearing. Everything runs on device with no account, no cloud and no network access.",
    points:[["Graded to ISO 20816", "Overall velocity in mm/s RMS, graded A to D with the machine class cited."], ["Names the fault", "Unbalance, misalignment, looseness, bearings and more, each with the evidence behind it."], ["Waterfall over time", "Every visit's spectrum stacked, so you see which line is growing."]],
    store:"https://apps.apple.com/app/id6799832780", github:"" },
  { name:"Beacon", cat:"Utilities", accent:"#3ae0ca", icon:"Beacon", key:"beacon", slug:"beacon", shots:4,
    desc:"Walk into a site, map the network, audit the hosts, and hand over a PDF before you leave.",
    long:"Beacon is a read-only network discovery and audit tool for IT consultants, MSP field techs and auditors. It sweeps the real subnet from the interface netmask, folds in the kernel neighbour table so firewalled and silent devices cannot hide from the device count, and browses Bonjour to name what it finds. Tap a host and Beacon audits it: TLS certificate expiry and chain, SSH hardening with weak key exchange and cipher detection, HTTP security headers, SNMP default communities, exposed service risk and default-credential fingerprints. It never tries a password. Every finding cites the evidence line it came from, because an auditor will not sign a black box. A topology map puts the gateway at the centre with every host on a spoke, and one tap produces a branded PDF with inventory, topology and findings ranked by severity. Save a scan and the next visit shows exactly what changed: new hosts, hosts gone, ports opened and closed. Everything is read-only and stays on the device, with no account and nothing sent to any cloud, which for an industrial or client network is the point.",
    points:[["Finds what hides", "Sweeps the real subnet and the neighbour table, so silent devices still count."], ["Audits without touching", "TLS, SSH, HTTP headers and default-credential fingerprints. It never tries a password."], ["A report to hand over", "One tap makes a branded PDF: inventory, topology, SNMP details and ranked findings."]],
    store:"https://apps.apple.com/app/id6799826142", github:"" },
  { name:"Quitter", cat:"Health & Fitness", accent:"#61d2b0", icon:"Quitter", key:"quitter", slug:"quitter", shots:7,
    desc:"Quit weed, smoking, alcohol and more. Day-by-day withdrawal tracking that tells you when it gets easier.",
    long:"Quitter walks you through withdrawal one honest day at a time. Pick what you are quitting (weed, cigarettes, vaping, alcohol, caffeine, sugar, social media, or a custom habit) and get a researched day-by-day timeline: what to expect, what helps, and what to skip. A slip restarts your streak but never erases your lifetime clean days, longest streak, or money saved. The home screen widget is a one-tap panic button straight to the Craving SOS breathing screen, and every craving you outlast gets counted. A one-tap mood log graphs the climb, milestones from 24 hours to one year get celebrated, and on supported iPhones an on-device AI companion answers questions about your exact day. Completely free: no ads, no subscription, no account, no cloud. Everything stays on your phone.",
    points:[["Day-by-day timeline", "What to expect, what helps and what to skip, for the exact day you are on."], ["Craving SOS", "A one-tap breathing screen, with your own plan for whatever set the craving off."], ["A slip is not the end", "It restarts the streak but never erases clean days, best streak or money saved."]],
    store:"https://apps.apple.com/app/id6792567196", github:"" },
  { name:"DeckGUI SSH", cat:"Developer Tools", accent:"#22ff8c", icon:"Deck", key:"deck", slug:"deck",
    desc:"A graphical SSH client: browse a host like a file manager with a live terminal docked below.",
    long:"DeckGUI SSH is a full SSH client, SFTP file manager, and live server monitor in one beautifully designed app. Run a real terminal (vim, htop, and nano all work), browse and edit files with save-back, and watch CPU, memory, and disk in real time with trend graphs. Local port forwarding, jump hosts, and auto-reconnect are built in. Credentials live in the iOS Keychain behind Face ID, with on-device key generation and host-key verification. No accounts, no tracking.",
    points:[["A real terminal", "vim, htop and nano all work, with jump hosts, port forwarding and auto-reconnect."], ["Files with a queue", "Browse and edit over SFTP. Transfers pause and resume at the byte they reached."], ["Live server monitor", "CPU, memory and disk in real time, with trend graphs."]],
    store:"https://apps.apple.com/app/id6788512029", github:"" },
  // ads:true → the generated privacy page includes the AdMob/ATT disclosure.
  { name:"Spinnit", cat:"Entertainment", accent:"#a78bff", icon:"Spinnit", key:"spinnit", slug:"spinnit", ads:true,
    desc:"Can't decide? Give the wheel a flick and let it choose, with confetti, haptics, and sound.",
    long:"Spinnit is a delightful decision wheel. Spin for Yes/No or add any custom options, with your own colors, emoji, and 6, 9, or 12 slices. Winners get confetti, fireworks, hearts, or stars. Save unlimited wheels or start from templates (what to eat, truth or dare, dice, names), weight the odds, run best-of series, and use draw mode for raffles. Live tallies, history and stats, share a result or a whole wheel by QR code, and even “Hey Siri, spin the wheel.”",
    points:[["Any wheel you like", "Yes or No, or your own options and emoji on 6, 9 or 12 slices."], ["Spin together", "Host a room and every phone nearby lands on the same answer at the same moment."], ["More than a coin flip", "Weighted odds, best-of series, raffle draws, history and stats."]],
    store:"https://apps.apple.com/app/id6788511873", github:"" },
  // All shot sets are 620x1341 (9:19.5) to match the phone mockups, which use
  // object-fit:cover and would slice anything squarer. Rebuilt 2026-08-09.
  { name:"Tunnel", cat:"Developer Tools", accent:"#22d3ee", icon:"Tunnel", key:"tunnel", slug:"tunnel", shots:4,
    desc:"A full SSH terminal, SFTP, and port forwarding in your pocket. Secured with Face ID.",
    long:"Tunnel puts a complete SSH workstation in your pocket: a real terminal, an SFTP file browser, and port forwarding, all secured behind Face ID with keys stored in the iOS Keychain. Connect to servers on your local network or across the internet, manage multiple hosts, and keep sessions alive, entirely on-device.",
    points:[["SSH in your pocket", "A real terminal, an SFTP file browser and port forwarding in one app."], ["The web, through the tunnel", "Open a router page, Grafana or a dev server over a port forward, inside the session."], ["Locked with Face ID", "Keys stay in the iOS Keychain, on your device."]],
    store:"https://apps.apple.com/app/id6788131375", github:"" },
  { name:"NetScan Pro", cat:"Utilities", accent:"#34d399", icon:"NetScanPro", key:"netscan", slug:"netscan", shots:4,
    desc:"See every device on your network in seconds. Ports, vendors, and latency at a glance.",
    long:"NetScan Pro maps your entire local network in seconds. Discover every connected device with its vendor, IP, and latency, scan open ports, browse Bonjour services, and wake machines with Wake-on-LAN. A fast, native scanner for anyone who wants to know exactly what's on their Wi-Fi.",
    points:[["Every device, in seconds", "Vendor, IP and latency for everything on your network."], ["Ports and services", "Scan open ports, browse Bonjour services and wake machines with Wake-on-LAN."], ["Router audit", "Reads your router's port forwards and flags the risky ones in plain words."]],
    store:"https://apps.apple.com/app/id6778565960", github:"" },
  { name:"DepthTag", cat:"Utilities", accent:"#38bdf8", icon:"DepthTag", key:"depthtag", slug:"depthtag", shots:4,
    desc:"Point, tap, measure. LiDAR-precise distances tagged onto the real world in AR.",
    long:"DepthTag turns your iPhone's LiDAR sensor into a precise measuring tool. Point at anything and tap to drop a distance tag, pinned onto the real world in augmented reality. Measure heights, gaps, and depths to the centimeter, save a list of readings, and see the live depth map, all on a LiDAR-equipped iPhone.",
    points:[["Tap to measure", "Drop a distance tag on anything, pinned to the real world in AR."], ["To the centimeter", "Heights, gaps and depths from the LiDAR sensor, saved as a list of readings."], ["Scan the whole room", "Walk a room and get its floor plan, as a PDF or a 3D model."]],
    store:"https://apps.apple.com/app/id6788135760", github:"" },
  { name:"SnapSweep", cat:"Photo & Video", accent:"#0ea5e9", icon:"SnapSweep", key:"snapsweep", slug:"snapsweep", shots:4,
    desc:"Reclaim your storage. Find duplicates, screenshots, and blurry shots, all on-device.",
    long:"SnapSweep cleans up your photo library without sending it anywhere to be scanned. An on-device scan finds duplicates, screenshots, blurry shots, and junk using PhotoKit and Vision, then lets you review and sweep them in a fast swipe-to-decide flow. If you want to keep the originals, an optional SFTP export archives them to a server you choose before you sweep. Watch your free storage climb, privately.",
    points:[["Private by design", "The scan runs on your phone. Your photos are never sent anywhere."], ["Swipe to decide", "Duplicates, screenshots, blurry shots and junk, reviewed in a fast swipe flow."], ["Space Goal", "Say how much room you need and by when. SnapSweep plans the way there, safest steps first."]],
    store:"https://apps.apple.com/app/id6788139595", github:"" },
  { name:"DoughRatio", cat:"Food & Drink", accent:"#f59e0b", icon:"DoughRatioApp", key:"doughratio", slug:"doughratio", shots:4,
    desc:"Baker's percentages, hydration, and batch scaling, worked out the instant you type.",
    long:"DoughRatio is a baker's percentage calculator that does the math the instant you type. Dial in hydration, salt, and starter, scale any recipe up or down by weight or number of loaves, and follow a timeline from mix to bake. Built for bread bakers who think in ratios.",
    points:[["Math as you type", "Hydration, salt and starter in baker's percentages, worked out instantly."], ["Scale any recipe", "Up or down by weight or by number of loaves."], ["Plan My Bake", "Pick when the bread should be ready and get a clock time for every step."]],
    store:"https://apps.apple.com/us/app/doughratio/id6761349279", github:"" },
  { name:"Score Split", cat:"Sports", accent:"#ef4444", icon:"ScoreSplit", key:"scoresplit", slug:"scoresplit", shots:4,
    desc:"Tap your side to score. Two players, one screen, zero arguments.",
    long:"Score Split is the simplest scorekeeper there is. Split the screen, tap your side to score, and settle any game (cards, ping-pong, backyard basketball) without arguments. Custom themes, quick reset, and a big, readable scoreboard.",
    points:[["Tap your side", "Split the screen and tap to score. Two players, one phone."], ["Made to be read", "A big scoreboard, custom themes and a quick reset."], ["Tournaments", "Round robin or knockout for three to sixteen players, with a card to share."]],
    store:"https://apps.apple.com/us/app/scoresplit-app/id6761349352", github:"" },
  { name:"WaveVision", cat:"Music", accent:"#a855f7", icon:"WaveVision", key:"wavevision", slug:"wavevision",
    desc:"Turn images into sound and sound back into images, using an on-device FFT.",
    long:"WaveVision is an audio-visual experiment: convert any image into sound by mapping pixels to frequencies, then turn sound back into an image with an on-device FFT. Fully offline, powered by the Accelerate framework, and endlessly fun to explore.",
    points:[["Image to sound", "Pixels are mapped to frequencies, so any picture becomes audio."], ["Sound back to image", "An on-device FFT rebuilds the picture from the sound."], ["Text through the air", "Type a note and play it. The phone next to you hears it and shows the text."]],
    store:"https://apps.apple.com/us/app/wavevision/id6761349326" },
  // heroShot:2 → 01 is the fullscreen aurora (gorgeous but dark/abstract at
  // hero size); the Sound tab at 02 reads clearly inside the hero phone frame.
  { name:"ToneScape", cat:"Health & Fitness", accent:"#2dd4bf", icon:"ToneScape", key:"tonescape", shots:4, heroShot:2, slug:"tonescape",
    desc:"Ambient soundscapes, binaural beats and generated noise for focus and sleep.",
    long:"ToneScape generates calming soundscapes for focus, relaxation, and sleep. Layer pure tones, binaural beats and noise, set a sleep timer, and keep everything playing in the background with the screen off. The white, pink and brown noise and the ocean and forest ambiences are synthesized in real time rather than looped from a short sample, so they stay unpredictable however long you run them. Lock-screen controls and haptic feedback included.",
    points:[["Layer your own sound", "Pure tones, binaural beats and noise, mixed the way you like."], ["Never a loop", "Noise, ocean and forest are synthesized live, so they never repeat."], ["Sessions", "A timeline of sounds that plays itself: four built in, or build your own."]],
    store:"https://apps.apple.com/us/app/tonescape/id6761738557" },
  { name:"BinaryHexCalc", cat:"Developer Tools", accent:"#22d3ee", icon:"BinaryHexCalc", key:"binaryhexcalc", shots:3, slug:"binaryhexcalc",
    desc:"Binary, hexadecimal, and decimal side by side, with live bit toggling.",
    long:"BinaryHexCalc shows binary, hexadecimal, and decimal side by side and keeps them in sync as you type. Toggle individual bits, run bitwise operations, and switch word sizes: a fast, focused tool for programmers and students working close to the metal.",
    points:[["Three bases, in sync", "Binary, hexadecimal and decimal side by side, updating as you type."], ["Bit by bit", "Toggle individual bits and switch word sizes."], ["Bitwise operations", "AND, OR, XOR, NOT, shifts and two's complement."]],
    store:"https://apps.apple.com/us/app/binaryhexcalc/id6755499704" },
];

if (typeof module !== 'undefined' && module.exports) module.exports = { APPS };
if (typeof window !== 'undefined') window.APPS = APPS;
