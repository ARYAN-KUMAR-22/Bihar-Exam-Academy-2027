/* Imported unchanged from BPSC-Saral (sources/bpsc-saral/content/lessons/sci-physics.json). Source pages and 'added' labels are the original author's. */
BEA.reg.lesson({
  "id": "sci-physics",
  "subjectId": "science",
  "unitId": "sci-u1",
  "title": "Physics in daily life",
  "status": "complete",
  "estMinutes": 90,
  "sources": [
    { "label": "NCERT Class 9 – Exploration, Ch. 4 \"Describing Motion Around Us\" (pp. 48–)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 04.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 6 \"How Forces Affect Motion\" (pp. 94–115)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 06.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 7 \"Work, Energy, and Simple Machines\" (pp. 116–139)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 07.pdf" },
    { "label": "NCERT Class 9 – Exploration, Ch. 10 \"Sound Waves\" (pp. 184–207)", "path": "02_NCERT_Books/English/Science/Class 09 - Exploration/Chapter 10.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 9 \"Light – Reflection and Refraction\" (pp. 134–160)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 09.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 10 \"The Human Eye and the Colourful World\" (pp. 161–170)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 10.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 11 \"Electricity\" (pp. 171–194)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 11.pdf" },
    { "label": "NCERT Class 10 – Science, Ch. 12 \"Magnetic Effects of Electric Current\" (pp. 195–207)", "path": "02_NCERT_Books/English/Science/Class 10 - Science/Chapter 12.pdf" },
    { "label": "NCERT Class 8 – Curiosity, Ch. 5 \"Exploring Forces\"", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 05.pdf" },
    { "label": "NCERT Class 8 – Curiosity, Ch. 6 \"Pressure, Winds, Storms, and Cyclones\"", "path": "02_NCERT_Books/English/Science/Class 08 - Curiosity/Chapter 06.pdf" },
    { "label": "NCERT Class 7 – Curiosity, Ch. 11 \"Light: Shadows and Reflections\"", "path": "02_NCERT_Books/English/Science/Class 07 - Curiosity/Chapter 11.pdf" },
    { "label": "BPSC 71st CCE Prelims (keys with remarks)", "path": "01_Previous_Year_Papers/Prelims/71st CCE 2025 Prelims GS (English).pdf" }
  ],
  "verifiedNote": "Laws of motion, momentum, work, energy, power and conservation of mechanical energy follow the new NCERT Class 9 Exploration Ch. 6–7; sound (speed table, hearing range, echo, sonar) follows Ch. 10; mirrors, refraction, lenses, the eye, scattering and electricity follow NCERT Class 10 Ch. 9–12; forces and pressure follow Class 8 Curiosity Ch. 5–6. Page numbers are the printed book pages. The photoelectric effect, X-rays, telescope resolution, escape velocity and the Moon's lack of atmosphere are not in these books and are marked 'added'. PYQ answers come only from official BPSC keys; the 70th-exam papers have no key in the library, so their answers are not shown. Explanations, Hinglish lines and practice questions are written for this platform. December 2026 expansion: diagrams follow NCERT Class 9 Exploration Chs. 6, 7, 10 and Class 10 Science Chs. 9–12.",
  "intro": {
    "about": "The physics BPSC actually asks: forces and Newton's laws, work–energy–power with simple numericals, sound, light (mirrors, lenses, the eye, scattering), current electricity, magnetism and household wiring.",
    "why": "Physics gives 6–9 questions in recent Prelims (the 71st paper had a block of numericals on work, power and electricity, all at Class 9–10 level). They are scoring because the rules are fixed and the arithmetic is simple.",
    "outcomes": [
      "State Newton's three laws and apply F = ma and work = force × displacement",
      "Convert units such as kWh to joules and use P = VI = I²R = V²/R",
      "Explain the speed of sound in different media, ultrasound, echo and sonar",
      "Use mirror and lens facts, eye defects and scattering to answer 'why' questions",
      "Explain fuses, earthing, short-circuits and the colour code of domestic wiring"
    ]
  },
  "topics": [
    {
      "id": "motion",
      "title": "1. Motion, force and Newton's laws",
      "source": "NCERT Cl. 9 Ch. 4 & 6; Cl. 8 Ch. 5",
      "blocks": [
        { "t": "p", "text": "Distance is the total path length; displacement is the shortest distance from start to end with direction. Average velocity is displacement divided by time, and average acceleration is the change in velocity divided by the time interval (Cl. 9 Ch. 4, p. 54). Uniform circular motion has constant speed but changing direction, so it is accelerated motion (p. 66)." },
        { "t": "flow", "title": "Newton's laws in one chain", "nodes": [
          { "id": "n0", "text": "No net force: the body keeps its state (inertia)", "kind": "start" },
          { "id": "n1", "text": "A net force changes momentum: F = ma" },
          { "id": "n2", "text": "Every push gets an equal, opposite push back" },
          { "id": "n3", "text": "Examples: braking bus, catching a ball, rocket recoil", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 9 Exploration, Ch. 6, pp. 100–108." },
        { "t": "table", "head": ["Law", "Statement (NCERT)", "Daily-life example"], "rows": [
          ["First law (inertia)", "An object at rest remains at rest, and an object in motion continues with constant velocity, unless a net force acts on it (Cl. 9, p. 100)", "Passengers jerk forward when a bus brakes; dust leaves a carpet when it is beaten"],
          ["Second law", "Rate of change of momentum is proportional to the net force and in its direction; F = ma (p. 104)", "A cricketer pulls the hands back while catching to reduce the force"],
          ["Third law", "When one object exerts a force on another, the second exerts an equal and opposite force on the first (p. 108)", "Recoil of a gun; a rocket; walking (foot pushes ground back)"]
        ], "caption": "Newton presented the three laws in 1687 (p. 100)" },
        { "t": "list", "items": [
          "Momentum = mass × velocity; it has the direction of velocity (p. 104).",
          "1 newton is the force that gives a 1 kg mass an acceleration of 1 m s⁻² (p. 104).",
          "A unit named after a person is written in lower case in full (newton) but its symbol is capital (N) (p. 100).",
          "Friction acts opposite to the direction of motion (p. 95). At constant velocity the net force is zero, so the applied push equals friction – that is why a 200 N push at constant velocity means 200 N friction (71st PYQ)."
        ] },
        { "t": "table", "head": ["Contact forces", "Non-contact forces"], "rows": [
          ["Muscular force, friction, normal force, tension", "Magnetic force, electrostatic force, gravitational force"]
        ], "caption": "NCERT Cl. 8 Ch. 5, pp. 66–71: non-contact forces act even when the objects do not touch (p. 69)" },
        { "t": "tree", "title": "Kinds of force", "root": { "text": "Forces", "children": [{ "text": "Contact", "note": "muscular, friction, normal force, tension" }, { "text": "Non-contact", "note": "magnetic, electrostatic, gravitational" }] }, "caption": "NCERT Class 8 Curiosity, Ch. 5, pp. 66–71." },
        { "t": "callout", "kind": "exam", "title": "Asked by BPSC", "text": "70th: 'Which is a non-contact force?' – magnetic force is NCERT's own first example (Cl. 8, p. 69). 71st: 200 N push at constant velocity – friction = 200 N (official key)." },
        { "t": "hinglish", "text": "Pehla niyam = jadatva (inertia); doosra = F = ma; teesra = kriya-pratikriya barabar aur ulti. Constant velocity matlab net force zero." }
      ]
    },
    {
      "id": "energy",
      "title": "2. Work, energy and power",
      "source": "NCERT Cl. 9 Ch. 7; Cl. 10 Ch. 11",
      "blocks": [
        { "t": "list", "items": [
          "Work = force × displacement in the direction of the force. 1 joule = 1 N × 1 m (Cl. 9 Ch. 7, p. 118).",
          "Kinetic energy is energy due to motion, ½mv² (p. 121); gravitational potential energy is mgh.",
          "Mechanical energy = kinetic + potential. For a freely falling body it stays the same if no other external force acts – conservation of mechanical energy (pp. 126–127). Potential energy falls while kinetic energy rises by the same amount.",
          "A real pendulum slows down because of friction at the support and air resistance; the energy is not destroyed but changes form (p. 127).",
          "Power is the rate of doing work; 1 watt = 1 joule per second. The unit honours James Watt, who built an efficient steam engine (pp. 129–130)."
        ] },
        { "t": "flow", "title": "A falling ball: energy changes form", "nodes": [
          { "id": "n0", "text": "At the top: all potential energy (mgh)", "kind": "start" },
          { "id": "n1", "text": "Halfway: part potential, part kinetic" },
          { "id": "n2", "text": "Just before the ground: almost all kinetic (½mv²)" },
          { "id": "n3", "text": "Total mechanical energy stays the same if air resistance is ignored", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "NCERT Class 9 Exploration, Ch. 7, pp. 126–127." },
        { "t": "table", "head": ["Quantity", "SI unit", "Useful conversion"], "rows": [
          ["Work / energy", "joule (J)", "1 kWh ('one unit' of electricity) = 3.6 × 10⁶ J (Cl. 10, p. 191)"],
          ["Power", "watt (W)", "1 kW = 1000 W; 1 horsepower ≈ 746 W (added)"],
          ["Force", "newton (N)", "1 N = 1 kg m s⁻²"],
          ["Pressure", "pascal (Pa) = N/m²", "1 millibar = 100 Pa = 1 hPa (Cl. 8, p. 87)"]
        ], "caption": "Units BPSC likes" },
        { "t": "callout", "kind": "exam", "title": "71st numericals (official keys)", "text": "Oxen exert 140 N over 15 m → work = 140 × 15 = 2100 J. A home uses 250 units → 250 × 3.6 × 10⁶ = 9 × 10⁸ J. A freely falling body loses potential energy – conservation of energy is not violated." },
        { "t": "hinglish", "text": "Kaam = bal × visthapan. 1 unit bijli = 1 kWh = 36 lakh joule. Girti cheez: PE ghata, KE badha, total wahi." }
      ]
    },
    {
      "id": "sound",
      "title": "3. Sound",
      "source": "NCERT Cl. 9 Ch. 10, pp. 184–207",
      "blocks": [
        { "t": "list", "items": [
          "Sound needs a material medium; it cannot travel through vacuum – shown by the bell-jar experiment (p. 187).",
          "Sound in air is a longitudinal wave of compressions and rarefactions. Speed = wavelength × frequency (p. 196).",
          "An aircraft faster than sound creates a loud 'sonic boom' (p. 190).",
          "Humans hear roughly 20 Hz to 20 kHz. Below 20 Hz is infrasound, above 20 kHz is ultrasound. Dogs, cats, bats and dolphins detect ultrasound; elephants detect infrasound (p. 199).",
          "Loudness depends on amplitude; pitch depends on frequency (p. 199).",
          "Echo is reflected sound from a distant hard surface (p. 201). Sonar (sound navigation and ranging) sends ultrasonic waves into water to find the distance, direction and speed of submarines or shipwrecks (p. 203)."
        ] },
        { "t": "table", "head": ["Medium (15 °C)", "Approximate speed of sound"], "rows": [
          ["Steel (solid)", "5000 m/s"],
          ["Water (liquid)", "1500 m/s"],
          ["Air (gas)", "340 m/s"]
        ], "caption": "NCERT Table 10.1, p. 197 – fastest in solids" },
        { "t": "bars", "title": "Speed of sound in three media", "unit": "m/s", "items": [
          { "label": "Steel", "parts": [["Speed", 5000]], "note": "about 5,000" },
          { "label": "Water", "parts": [["Speed", 1500]], "note": "about 1,500" },
          { "label": "Air", "parts": [["Speed", 340]], "note": "about 340" }
        ], "caption": "NCERT Class 9 Exploration, Table 10.1, p. 197." },
        { "t": "tree", "title": "Sound by frequency", "root": { "text": "Sound", "children": [{ "text": "Infrasound", "note": "below 20 Hz; elephants hear it" }, { "text": "Audible", "note": "20 Hz to 20 kHz; humans" }, { "text": "Ultrasound", "note": "above 20 kHz; bats, dolphins, dogs; sonar" }] }, "caption": "NCERT Class 9 Exploration, Ch. 10, p. 199." },
        { "t": "callout", "kind": "fact", "title": "Why we see lightning before thunder", "text": "Light travels at 3 × 10⁸ m/s, almost a million times faster than sound in air, so a 5-second gap means the strike was about 340 × 5 = 1.7 km away (NCERT example, p. 197)." },
        { "t": "hinglish", "text": "Awaaz ko madhyam chahiye – steel mein sabse tez (5000), paani 1500, hawa 340 m/s. 20 Hz se 20 kHz tak hum sunte hain." }
      ]
    },
    {
      "id": "light",
      "title": "4. Light – reflection, refraction and lenses",
      "source": "NCERT Cl. 10 Ch. 9; Cl. 7 Ch. 11",
      "blocks": [
        { "t": "p", "text": "Light travels in a straight line (rectilinear propagation), which is why opaque objects cast shadows (Cl. 7 Ch. 11, p. 155). Light is fastest in vacuum, 3 × 10⁸ m/s, marginally slower in air and much slower in glass or water (Cl. 10, p. 148). Refraction – bending at a boundary – happens because the speed of light changes between media (p. 147)." },
        { "t": "table", "head": ["Device", "Uses (NCERT)", "Why"], "rows": [
          ["Concave mirror", "Torches, searchlights, headlights; shaving mirrors; dentists' mirrors; solar furnaces (p. 140)", "Gives parallel beams, magnified images, or concentrates sunlight"],
          ["Convex mirror", "Rear-view (wing) mirrors of vehicles (p. 142)", "Always erect, diminished image with a wide field of view"],
          ["Convex lens", "Corrects hypermetropia; magnifying glass", "Converging; power is positive"],
          ["Concave lens", "Corrects myopia", "Diverging; power is negative"]
        ], "caption": "Power of a lens P = 1/f (f in metres); unit dioptre (D) (p. 158)" },
        { "t": "tree", "title": "Mirrors and lenses", "root": { "text": "Optical devices", "children": [{ "text": "Mirrors", "children": [{ "text": "Concave", "note": "headlights, shaving mirror, solar furnace" }, { "text": "Convex", "note": "rear-view mirror" }] }, { "text": "Lenses", "children": [{ "text": "Convex (converging)", "note": "positive power; fixes hypermetropia" }, { "text": "Concave (diverging)", "note": "negative power; fixes myopia" }] }] }, "caption": "From the table above (NCERT Class 10 Ch. 9)." },
        { "t": "list", "items": [
          "Refractive index of medium 2 relative to medium 1 = speed in medium 1 ÷ speed in medium 2 (p. 148).",
          "1 dioptre is the power of a lens of focal length 1 m (p. 158)."
        ] },
        { "t": "callout", "kind": "source", "title": "Added – telescopes", "text": "A telescope's resolving power increases with the diameter (aperture) of its objective, because a wider aperture reduces diffraction blurring – which is why large telescopes are built (not in the NCERT chapter)." },
        { "t": "hinglish", "text": "Concave mirror = headlight, dentist, solar furnace; convex mirror = gaadi ka side mirror. Convex lens + power, concave lens − power." }
      ]
    },
    {
      "id": "eye",
      "title": "5. The human eye and natural optical phenomena",
      "source": "NCERT Cl. 10 Ch. 10, pp. 161–170",
      "blocks": [
        { "t": "list", "items": [
          "The lens forms an image on the retina; most refraction happens at the cornea. The iris controls the size of the pupil (p. 161).",
          "A normal eye sees clearly from about 25 cm (near point, the least distance of distinct vision) to infinity (far point) (p. 162).",
          "Cataract: the eye lens becomes milky and cloudy in old age; vision is restored by surgery (p. 162)."
        ] },
        { "t": "flow", "title": "How the eye forms an image", "nodes": [
          { "id": "n0", "text": "Light enters through the cornea (most bending here)", "kind": "start" },
          { "id": "n1", "text": "The iris sets the pupil size" },
          { "id": "n2", "text": "The lens fine-tunes the focus" },
          { "id": "n3", "text": "An image forms on the retina" },
          { "id": "n4", "text": "The optic nerve carries signals to the brain", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"],
          ["n3", "n4"]
        ], "caption": "NCERT Class 10 Science, Ch. 10, p. 161." },
        { "t": "table", "head": ["Defect", "Problem", "Correction"], "rows": [
          ["Myopia (near-sightedness)", "Distant objects blurred; far point nearer than infinity", "Concave lens"],
          ["Hypermetropia (far-sightedness)", "Nearby objects blurred; near point beyond 25 cm", "Convex lens"],
          ["Presbyopia", "Power of accommodation decreases with age", "Bifocal lenses"]
        ], "caption": "NCERT pp. 162–164" },
        { "t": "table", "head": ["Phenomenon", "Cause (NCERT)"], "rows": [
          ["Rainbow", "Dispersion, refraction and internal reflection of sunlight in raindrops (pp. 166–167)"],
          ["Twinkling of stars", "Atmospheric refraction of starlight (p. 168)"],
          ["Blue sky; red sunrise and sunset", "Scattering of light by air molecules (p. 169)"],
          ["Tyndall effect", "Scattering by colloidal particles, e.g. a sunbeam in a smoky room (p. 169)"],
          ["Red danger signals", "Red is least scattered by fog or smoke, so it is seen from far (p. 169)"]
        ], "caption": "Optical phenomena" },
        { "t": "hinglish", "text": "Myopia = door dhundhla, concave lens; hypermetropia = paas dhundhla, convex lens. Aasmaan neela = scattering; taare timtimaate = refraction." }
      ]
    },
    {
      "id": "electricity",
      "title": "6. Current electricity",
      "source": "NCERT Cl. 10 Ch. 11, pp. 171–194",
      "blocks": [
        { "t": "list", "items": [
          "An ammeter is connected in series; a voltmeter in parallel (pp. 172–173).",
          "Ohm's law: potential difference across a conductor is proportional to the current through it, V = IR (p. 176).",
          "Resistance R = ρl/A; resistivity ρ is a property of the material, unit Ω m (p. 178).",
          "Alloys such as nichrome have high resistivity and do not burn easily, so they are used in heaters and irons. Tungsten is used for bulb filaments; copper and aluminium for transmission lines (p. 179).",
          "Heating effect: energy dissipated as heat, H = I²Rt, used in heaters, irons and the fuse (p. 188).",
          "Electric power P = VI = I²R = V²/R; unit watt (p. 191)."
        ] },
        { "t": "flow", "title": "Ohm's law at work: a 100 W bulb on 220 V", "nodes": [
          { "id": "n0", "text": "P = VI, so I = P ÷ V", "kind": "start" },
          { "id": "n1", "text": "I = 100 ÷ 220 ≈ 0.45 A" },
          { "id": "n2", "text": "R = V ÷ I = V² ÷ P" },
          { "id": "n3", "text": "R = 220² ÷ 100 = 484 Ω", "kind": "end" }
        ], "edges": [
          ["n0", "n1"],
          ["n1", "n2"],
          ["n2", "n3"]
        ], "caption": "Worked example using NCERT Class 10 Ch. 11 formulas." },
        { "t": "callout", "kind": "exam", "title": "71st PYQ trap", "text": "'Which term does not denote electric power?' – IR² is the odd one; the valid forms are VI, I²R and V²/R (NCERT p. 191)." },
        { "t": "callout", "kind": "source", "title": "Added – photoelectric cell", "text": "A photoelectric cell converts light energy into electrical energy: light falling on a metal surface ejects electrons (the photoelectric effect, explained by Einstein – Nobel Prize 1921). Used in automatic doors, light meters and solar-cell principles. 69th official key: option A." },
        { "t": "callout", "kind": "source", "title": "Added – conduction in liquids", "text": "Salt water and fruit juices (acids) conduct electricity because they contain free ions; pure (distilled) water conducts very poorly. That is why the 69th key marked 'None of the above' for 'which is a bad conductor'." },
        { "t": "hinglish", "text": "V = IR; P = VI = I²R = V²/R. Ammeter series mein, voltmeter parallel mein. Nichrome heater mein, tungsten bulb mein." }
      ]
    },
    {
      "id": "magnetism",
      "title": "7. Magnetic effects and household wiring",
      "source": "NCERT Cl. 10 Ch. 12; Cl. 8 Ch. 4",
      "blocks": [
        { "t": "list", "items": [
          "A current-carrying conductor produces a magnetic field – discovered by Hans Christian Oersted (Cl. 8 Ch. 4, p. 48). A current-carrying coil with an iron core is an electromagnet (p. 50), used in cranes, bells, motors and loudspeakers (p. 49).",
          "Right-hand thumb rule gives the direction of the field around a straight conductor (Cl. 10, p. 200).",
          "Fleming's left-hand rule gives the direction of force on a current-carrying conductor in a magnetic field – the basis of the electric motor (p. 203).",
          "SI unit of magnetic field: tesla (T) (added; NCERT does not name it in this chapter)."
        ] },
        { "t": "table", "head": ["Domestic wiring (India)", "Detail (NCERT pp. 204–206)"], "rows": [
          ["Supply", "AC at 220 V and 50 Hz"],
          ["Live wire", "Red insulation"],
          ["Neutral wire", "Black insulation"],
          ["Earth wire", "Green insulation; connected to a metal plate deep in the earth; protects users of metal-bodied appliances from shocks"],
          ["Circuits", "15 A for heavy appliances (geysers, coolers); 5 A for bulbs and fans"],
          ["Fuse", "Most important safety device against short-circuiting and overloading"]
        ], "caption": "Appliances are connected in parallel so each gets the same voltage" },
        { "t": "tree", "title": "Household wiring", "root": { "text": "Home supply: 220 V AC, 50 Hz", "children": [{ "text": "Live wire", "note": "red" }, { "text": "Neutral wire", "note": "black" }, { "text": "Earth wire", "note": "green; protects users" }, { "text": "Circuits", "children": [{ "text": "15 A", "note": "geysers, coolers" }, { "text": "5 A", "note": "bulbs, fans" }] }, { "text": "Fuse", "note": "guards against overload and short circuit" }] }, "caption": "NCERT Class 10 Science, Ch. 12, pp. 204–206." },
        { "t": "callout", "kind": "exam", "title": "71st PYQs (official keys)", "text": "In a short circuit the current becomes very high (resistance near zero). The device that protects equipment is the fuse. Note: earthing is what protects the user from shock; the fuse protects the circuit – BPSC's question mixed the two and keyed 'fuse'." },
        { "t": "hinglish", "text": "Laal = live, kaala = neutral, hara = earth. 220 V, 50 Hz. Short circuit mein current bahut badh jaata hai – fuse pighal ke circuit tod deta hai." }
      ]
    },
    {
      "id": "pressure",
      "title": "8. Pressure, atmosphere and modern physics in brief",
      "source": "NCERT Cl. 8 Ch. 6; added",
      "blocks": [
        { "t": "list", "items": [
          "Pressure = force ÷ area; unit pascal (Pa) (Cl. 8, p. 82).",
          "Air exerts atmospheric pressure in all directions; the air column over a 15 cm × 15 cm area weighs as much as a 225 kg mass (2250 N) (pp. 86–87). Weather maps use millibars or hectopascals (1 mb = 100 Pa) (p. 87).",
          "Winds blow from high-pressure to low-pressure areas (p. 87)."
        ] },
        { "t": "table", "head": ["Topic (added)", "Key fact"], "rows": [
          ["No atmosphere on the Moon", "The Moon's escape velocity (~2.4 km/s) is lower than the typical (rms) speed of gas molecules at its day temperatures, so gases escape"],
          ["X-rays", "Electromagnetic waves with no charge – not deflected by electric or magnetic fields (discovered by Röntgen, 1895)"],
          ["Electron accelerated through V volts", "Gains kinetic energy eV joules (e = charge)"],
          ["Liquefaction of gases", "Needs low temperature and high pressure"]
        ], "caption": "Facts asked by BPSC that the school books do not cover" },
        { "t": "hinglish", "text": "Chand par hawa nahi – escape velocity kam hai, gas molecule bhaag jaate hain. X-ray par charge nahi, isliye field se nahi mudti." }
      ]
    },
    {
      "id": "traps",
      "title": "9. Common traps and quick revision",
      "source": "Compiled from this lesson",
      "blocks": [
        { "t": "p", "text": "These are the points where exam options most often try to catch you. Read each line as 'the trap → the fact'." },
        { "t": "list", "items": [
          "'At constant velocity there is no friction' → Net force is zero, so push equals friction.",
          "'Sound travels fastest in air' → Fastest in solids (steel about 5,000 m/s).",
          "'Concave lens fixes hypermetropia' → Concave fixes myopia; convex fixes hypermetropia.",
          "'Red signals are used because red scatters most' → Red scatters least, so it is seen from far.",
          "'An ammeter goes in parallel' → Ammeter in series; voltmeter in parallel.",
          "'IR² is electric power' → Power is VI, I²R or V²/R.",
          "'The earth wire is red' → Live red, neutral black, earth green.",
          "'Twinkling of stars is scattering' → It is atmospheric refraction."
        ] },
        { "t": "callout", "kind": "exam", "title": "How BPSC frames these", "text": "BPSC asks Newton's laws in daily life, energy units and numericals, speed of sound, mirror and lens uses, eye defects, power formulas and home wiring." },
        { "t": "hinglish", "text": "Thos mein awaaz sabse tez. Myopia = concave, hypermetropia = convex. Ammeter series, voltmeter parallel. 1 unit = 3.6 × 10⁶ J." }
      ]
    }
  ],
  "exam": {
    "prelims": [
      "Newton's laws with daily-life examples; momentum = mv; F = ma",
      "Work = F × d; 1 kWh = 3.6 × 10⁶ J; P = VI = I²R = V²/R",
      "Speed of sound: steel 5000 > water 1500 > air 340 m/s; hearing 20 Hz–20 kHz",
      "Concave vs convex mirror uses; lens power in dioptres",
      "Eye defects and lenses; scattering, refraction, dispersion examples",
      "Domestic wiring colours, 220 V / 50 Hz, fuse and earthing",
      "Speed of sound: steel about 5,000 m/s, water 1,500 m/s, air 340 m/s (NCERT Class 9 Table 10.1).",
      "1 kWh = 3.6 × 10⁶ J (NCERT Class 10 p. 191)."
    ],
    "mains": [
      "Explain with examples how Newton's laws of motion operate in everyday life and in rocket propulsion.",
      "What safety measures are used in domestic electric circuits? Explain the role of fuse and earthing.",
      "Explain the scientific basis of the blue sky, red sunset and twinkling stars."
    ],
    "pyqIds": ["71stcceprelims-q121", "71stcceprelims-q123", "71stcceprelims-q125", "71stcceprelims-q126", "71stcceprelims-q128", "71stcceprelims-q129", "71stcceprelims-q130", "71stcceprelims-q124", "69thcceprelims-q16", "69thcceprelims-q19", "70thcceprelims-q122", "70thcceprelims-q64", "70thcceprelimsreexam-q15", "70thcceprelimsreexam-q90", "70thcceprelimsreexam-q129", "70thcceprelimsreexam-q136", "70thcceprelimsreexam-q36", "70thcceprelimsreexam-q114"],
    "note": "The 71st paper put eight physics questions together (q121–q130), nearly all Class 9–10 numericals or definitions. 70th-exam questions show 'Answer not shown' because no official key is in the library – work them out from this chapter."
  },
  "summary": {
    "points": [
      "Newton's laws: inertia, F = ma, equal and opposite reaction; at constant velocity the net force is zero.",
      "Work = force × displacement; mechanical energy is conserved in free fall; 1 kWh = 3.6 MJ.",
      "Sound needs a medium and is fastest in solids; ultrasound powers sonar.",
      "Concave mirrors concentrate light, convex mirrors widen the view; lens power is 1/f.",
      "Myopia – concave lens; hypermetropia – convex lens; scattering makes the sky blue.",
      "V = IR; P = VI; fuse guards circuits, earthing guards people.",
      "Most everyday physics questions in BPSC reduce to a formula from NCERT Class 9 or 10."
    ],
    "dates": [["1687", "Newton's laws of motion published"], ["1820", "Oersted links electricity and magnetism (added)"], ["1895", "Röntgen discovers X-rays (added)"], ["1921", "Einstein's Nobel for the photoelectric effect (added)"]],
    "terms": [["Inertia", "Tendency to resist a change in state of rest or motion"], ["Momentum", "Mass × velocity"], ["Dioptre", "Unit of lens power; 1 D = 1 m⁻¹"], ["Resistivity", "Material property; R = ρl/A"], ["Infrasound", "Below 20 Hz"], ["Ultrasound", "Above 20 kHz"], ["Dioptre", "Power of a lens of focal length 1 m"], ["Sonar", "Sound navigation and ranging using ultrasound"]],
    "memory": ["Sound speed SWA: Steel 5000 > Water 1500 > Air 340.", "Wiring 'RBG' = Red live, Black neutral, Green earth.", "Steel 5000, water 1500, air 340"]
  },
  "practice": [
    { "id": "sciphy-p1", "type": "mcq", "label": "Practice (AI-generated)", "q": "A 2 kW heater runs for 3 hours. Energy used is:", "options": ["6 kWh", "0.67 kWh", "6000 J", "2.16 × 10⁶ J"], "answer": 0, "explain": "Energy = power × time = 2 kW × 3 h = 6 kWh (= 2.16 × 10⁷ J)." },
    { "id": "sciphy-p2", "type": "mcq", "label": "Practice (AI-generated)", "q": "Rear-view mirrors of vehicles are:", "options": ["Plane", "Concave", "Convex", "Cylindrical"], "answer": 2, "explain": "Convex mirrors give an erect, diminished image with a wide field of view (NCERT Cl. 10, p. 142)." },
    { "id": "sciphy-p3", "type": "multi", "label": "Practice (AI-generated)", "q": "Which are non-contact forces? (Select all that apply)", "options": ["Magnetic force", "Friction", "Gravitational force", "Electrostatic force"], "answer": [0, 2, 3], "explain": "Friction needs contact (NCERT Cl. 8 Ch. 5)." },
    { "id": "sciphy-p4", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Danger signals are red because red light is scattered the most by fog.", "answer": false, "explain": "Red is scattered the least, so it travels farthest through fog (NCERT p. 169)." },
    { "id": "sciphy-p5", "type": "ar", "label": "Practice (AI-generated)", "q": "Assertion (A): Sound cannot be heard on the Moon's surface.\nReason (R): Sound needs a material medium to travel.", "options": ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], "answer": 0, "explain": "No air on the Moon; sound cannot travel through vacuum (NCERT Cl. 9, p. 187)." },
    { "id": "sciphy-p6", "type": "match", "label": "Practice (AI-generated)", "q": "Match:\nA. Myopia  B. Hypermetropia  C. Presbyopia  D. Cataract\n1. Cloudy eye lens  2. Concave lens  3. Convex lens  4. Bifocal lens", "options": ["A-2, B-3, C-4, D-1", "A-3, B-2, C-4, D-1", "A-2, B-3, C-1, D-4", "A-4, B-3, C-2, D-1"], "answer": 0, "explain": "NCERT Cl. 10 Ch. 10, pp. 162–164." },
    { "id": "sciphy-p7", "type": "mcq", "label": "Practice (AI-generated)", "q": "A 100 W bulb runs on 220 V. The current is about:", "options": ["0.45 A", "2.2 A", "22 A", "0.045 A"], "answer": 0, "explain": "I = P/V = 100/220 ≈ 0.45 A." },
    { "id": "sciphy-p8", "type": "short", "label": "Practice (AI-generated)", "q": "Why is the earth wire important for appliances with metal bodies? (2 lines)", "modelAnswer": "It gives a low-resistance path to the earth, so any leakage current keeps the metal body at earth potential and the user does not get a severe shock (NCERT Cl. 10, p. 204)." },
    { "id": "sciphy-p9", "type": "mains", "label": "Practice (AI-generated)", "q": "Explain the scientific principles behind any five everyday phenomena of light. (250 words)", "points": ["Rectilinear propagation – shadows", "Refraction – bent pencil in water, twinkling stars", "Dispersion – rainbow", "Scattering – blue sky, red sunset, red signals", "Reflection – mirrors in vehicles, torches", "Conclusion – applications in technology"] },
    { "id": "sciphy-p10", "type": "mcq", "label": "Practice (AI-generated)", "q": "Humans can hear sound in the range:", "options": ["20 Hz to 20 kHz", "2 Hz to 2 kHz", "20 kHz to 200 kHz", "200 Hz to 2 MHz"], "answer": 0, "explain": "NCERT Class 9 Ch. 10, p. 199." },
    { "id": "sciphy-p11", "type": "mcq", "label": "Practice (AI-generated)", "q": "In Indian homes, the earth wire has insulation of colour:", "options": ["Green", "Red", "Black", "Blue"], "answer": 0, "explain": "NCERT Class 10 Ch. 12." },
    { "id": "sciphy-p12", "type": "tf", "label": "Practice (AI-generated)", "q": "True or False: Most refraction of light in the eye happens at the cornea.", "answer": true, "explain": "NCERT Class 10 p. 161." }
  ],
  "flashcards": [
    { "q": "Newton's first law is also called?", "a": "Law of inertia" },
    { "q": "1 kWh in joules?", "a": "3.6 × 10⁶ J" },
    { "q": "Speed of sound in steel, water, air?", "a": "≈5000, 1500, 340 m/s" },
    { "q": "Human hearing range?", "a": "20 Hz – 20 kHz" },
    { "q": "Sonar uses?", "a": "Ultrasonic waves" },
    { "q": "Speed of light in vacuum?", "a": "3 × 10⁸ m/s" },
    { "q": "Lens for myopia?", "a": "Concave" },
    { "q": "Why is the sky blue?", "a": "Scattering of light by air molecules" },
    { "q": "Electric power formulas?", "a": "VI = I²R = V²/R" },
    { "q": "Bulb filament metal?", "a": "Tungsten" },
    { "q": "Indian domestic supply?", "a": "220 V AC, 50 Hz" },
    { "q": "Earth wire colour?", "a": "Green" },
    { "q": "Speed of sound in air?", "a": "About 340 m/s" },
    { "q": "Lens for myopia?", "a": "Concave" },
    { "q": "1 kWh in joules?", "a": "3.6 × 10⁶ J" },
    { "q": "Earth wire colour?", "a": "Green" }
  ]
});
