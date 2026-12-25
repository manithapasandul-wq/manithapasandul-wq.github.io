/* ==========================================================================
   PORTFOLIO CONTENT DATA
   --------------------------------------------------------------------------
   All site content lives in this single file so it can be edited without
   touching markup or logic.

   Profile text, education, experience, projects, awards, and interests are
   real, sourced from the project portfolio document.

   Project images come from the supplied image set: the fabricated UAV and
   its flight tests, the ANSYS Fluent S809 study, the Formula Student
   front-wing CFD, and the SolidWorks propeller model. The gas turbine and
   wing-stress cards still borrow a related photograph, as no images of
   those rigs were supplied.

   >>> REPLACE-ME markers point to what is still outstanding: contact email
   >>> and phone, LinkedIn / Twitter / Instagram URLs, and the CV file.
   ========================================================================== */

const PORTFOLIO_DATA = {
  // REPLACE-ME: swap intro copy, image, and links with the real profile.
  profile: {
    name: "Manitha Pasandul",
    title: "Mechanical engineer, specialized in Aeronautical Stream",
    tagline:
      "Mechanical Engineering graduate, specialized in the Aeronautical stream from the University of Moratuwa, Sri Lanka, with First Class Honours. Experienced in flight-dynamics modelling, aerodynamic design, CFD, structural analysis, and experimental flight testing through undergraduate research, Formula Student, and industrial training. As a prospective PhD student, I am interested in astrodynamics, spacecraft guidance and control, and hypersonic aerodynamics, particularly research that tests computational models against real data.",
    intro:
      "I am a final-year Mechanical Engineering undergraduate at the University of Moratuwa, specialising in Aeronautical Engineering. My work combines simulation, experimental validation, and practical engineering design across flight dynamics, propulsion, aerodynamics, and aircraft systems.",
    location: "Sri Lanka",
    email: "manithapasandul@gmail.com",
    phone: "+94 77 000 0000", // Replace with your current phone number
    cvUrl: "assets/cv/Manitha_Pasandul_Resume_Portfolio.pdf?v=1",
    profileImage: "assets/images/profile.jpg",
    socials: {
      linkedin: "https://www.linkedin.com/in/manitha-pasandul/",
      github: "https://github.com/manithapasandul-wq",
      twitter: "https://x.com/MPasandul",
    },
  },

  about: {
    paragraphs: [
      "I am a Mechanical Engineering graduate, specialized in the <strong>Aeronautical Stream</strong> at the University of Moratuwa, one of Sri Lanka’s leading engineering universities. My research interests lie in astrodynamics, spacecraft guidance and control, hypersonic aerodynamics, and flight dynamics.",
      "My primary research is my final-year project on fixed-wing UAV flight dynamics, which combines aerodynamic modelling, dynamic stability analysis, simulation, and flight-test data to evaluate and fine-tune UAV behaviour. Using a modular UAV design framework developed by a teammate, I studied how changes in aircraft geometry affect dynamic stability and proposed a sensitivity-guided method for tuning it. I also designed, fabricated, instrumented, and flight-tested fixed-wing UAVs so that predictions could be compared with measured flight behaviour.",
      "My other major projects include propeller design and performance analysis using Blade Element Theory, the analytical structural design of a sailplane wing, and the FEA modelling and experimental validation of an aircraft wing structure using a dedicated test apparatus. I also served as an aerodynamics engineer for Sri Lanka’s first Formula Student car project, leading the aerodynamic package development for the team’s second vehicle, E2.",
      "Together, these projects have provided me with a strong foundation in CFD, FEA, CAD, MATLAB, analytical modelling, data analysis, and experimental testing. My industrial training at SriLankan Airlines further connected this academic experience with practical aircraft engineering through exposure to the Engine Module, NDT, Structures, Paint and Composite, and Wheels and Brakes Workshops.",
      "Looking ahead, I want to take this work from aircraft to spacecraft. My UAV research compared reduced-order predictions with flight-test data, and the differences showed me which modelling assumptions needed to improve. I hope to bring that approach to doctoral research in <strong>astrodynamics</strong>, spacecraft guidance and control, and <strong>hypersonic aerodynamics</strong>, which come together when a vehicle enters an atmosphere. My long-term goal is to help make space missions safer and more reliable through models that are both efficient and trustworthy. I am currently seeking PhD opportunities in these areas.",
    ],
    stats: [
      { value: "3.80/4", label: "Final CGPA" },
      { value: "6+", label: "Major Projects" },
      { value: "5 Months", label: "Aeronautical Engineering Training" },
      { value: "5", label: "Dean’s List Semesters" },
    ],
  },

  // Vertical timeline data — university + school education.
  education: [
    {
      level: "University",
      institution: "University of Moratuwa, Sri Lanka",
      program: "BSc (Hons) Mechanical Engineering — Aeronautical Engineering Specialisation",
      period: "2022 — 2026",
      classification: "First Class Division | GPA: 3.8/4.00",
      highlights: [
        "Dean’s List recognition in Semesters 2, 4, 6, 7, and 8.",
        "Relevant coursework: Astronomy and Cosmology (A+), Turbomachinery and Aircraft Propulsion (A+), Fluid Mechanics (A+), Fluid Dynamics (A+), Flight Dynamics and Control, Control Systems Engineering, Aerodynamics, Computational Fluid Dynamics, and Numerical Methods.",
        "Final-year research focused on parametric sensitivity analysis and fine-tuning of fixed-wing UAV flight dynamics.",
        "Academic and project experience in CFD, FEA, CAD, MATLAB, flight testing, structural analysis, and propulsion systems.",
      ],
    },
    {
      level: "English Proficiency",
      institution: "IDP IELTS",
      program: "IELTS Academic — Overall Band 7.5",
      period: "September 2026",
      classification: "Overall Band Score: 7.5",
      highlights: [
        "Listening: 8.5",
        "Reading: 8.0",
        "Writing: 7.0",
        "Speaking: 6.5",
      ],
    },
    {
      level: "Advanced Level",
      institution: "Bandaranayake College, Gampaha",
      program: "G.C.E. Advanced Level — Physical Science Stream",
      period: "2018 — 2020",
      classification: "2 A’s and 1 B | Z-score: 2.1187 | Island Rank: 684",
      highlights: [
        "Subjects: Combined Mathematics, Physics, and Chemistry.",
      ],
    },
    {
      level: "Ordinary Level",
      institution: "Bandaranayake College, Gampaha",
      program: "G.C.E. Ordinary Level",
      period: "2016 — 2017",
      classification: "9 A’s",
      highlights: [
        "Completed the G.C.E. Ordinary Level examination with nine A grades.",
      ],
    },
  ],

  // Skills grouped by category, shown as plain lists.
  skills: [
    {
      category: "Aerospace Software",
      tags: ["AVL", "XFLR5", "XFOIL", "FLOW5"],
    },
    {
      category: "Analysis Methods",
      tags: ["Vortex Lattice Method", "Blade Element Theory", "Eigenvalue & Modal Analysis", "Sensitivity Analysis", "FFT & Prony Analysis", "Multi-Objective Genetic Algorithms"],
    },
    {
      category: "Experimental Methods",
      tags: ["UAV Fabrication", "Flight Testing", "IMU Data Logging", "Wind-Tunnel Testing", "Strain Gauge Measurement", "Carbon Fibre Composites"],
    },
    {
      category: "Simulation",
      tags: ["ANSYS Fluent", "ANSYS Structural", "CFD", "FEA"],
    },
    {
      category: "CAD & Design",
      tags: ["SolidWorks", "AutoCAD", "Technical Drawing", "Mechanical Design", "Manufacturing"],
    },
    {
      category: "Programming & Management",
      tags: ["Python", "MATLAB", "Project Management"],
    },
  ],

  // Work / research / volunteer experience — timeline style.
  experience: [
    {
      id: "srilankan-airlines",
      images: [
        { src: "assets/images/experience/srilankan/cockpit.webp", caption: "Airbus cockpit familiarisation" },
        { src: "assets/images/experience/srilankan/training-team.webp", caption: "Engineering training team" },
        { src: "assets/images/experience/srilankan/training-centre.webp", caption: "SriLankan Airlines training centre" },
        { src: "assets/images/experience/srilankan/engine-module.webp", caption: "Beside a turbofan engine in the Engine Module Workshop" },
      ],
      detailPage: "srilankan-airlines.html",
      detailPageLabel: "View Full Experience",
      type: "Industrial Training",
      position: "Trainee Aeronautical Engineer",
      organisation: "SriLankan Airlines Engineering",
      period: "January 2025 — June 2025",
      summary: [
        "Completed a five-month industrial training placement at SriLankan Airlines Engineering, gaining practical knowledge across seven specialised workshops, including the Engine Module, NDT, and Paint and Composite Workshops, as well as base-maintenance and battery facilities supporting Airbus A320-family and A330 aircraft.",
        "The training strengthened my understanding of aircraft systems, inspection methods, technical documentation, quality control, and aviation safety procedures, while developing my attention to detail, experimental discipline, teamwork, and practical engineering awareness.",
      ],
      details: [
        {
          title: "Training Overview",
          paragraphs: [
            "Completed a five-month industrial training placement at SriLankan Airlines Engineering, gaining practical exposure to aircraft maintenance, component overhaul, inspection, repair, engineering documentation, and aviation safety. The training covered line and base maintenance operations, specialised component workshops, and maintenance practices used for Airbus A320-family and A330 aircraft.",
          ],
        },
        {
          title: "Wheels and Brakes Workshop",
          bullets: [
            "Participated in the disassembly and assembly of aircraft wheel units from main and nose landing-gear systems.",
            "Recorded wheel-hub part numbers, serial numbers, tyre conditions, and visible defects before maintenance.",
            "Assisted with tyre deflation, bearing and circlip removal, bead separation, wheel-hub dismantling, component cleaning, lubrication, and reassembly.",
            "Applied high-temperature bearing grease and graphite-based lubricant to wheel bolts, washers, and threaded areas.",
            "Gained experience with torque-controlled assembly procedures and nitrogen inflation of aircraft tyres.",
            "Studied thermal plugs, overpressure relief valves, tyre-pressure sensors, wire-locking mechanisms, and self-locking wheel-hub nuts.",
            "Examined carbon brake assemblies, including rotors, stators, hydraulic pistons, and independent hydraulic systems providing braking redundancy.",
          ],
        },
        {
          title: "Safety Workshop",
          bullets: [
            "Assisted with the inspection and maintenance of cabin safety equipment, including slide rafts, life jackets, seat belts, fire extinguishers, and emergency equipment.",
            "Observed the rapid inflation and leakage inspection of an Airbus aircraft slide raft.",
            "Supported the folding, air removal, compression, vacuum packing, and repacking of slide-raft assemblies and their gas cylinders.",
            "Inspected, folded, labelled, and vacuum-packed inflatable safety jackets according to workshop procedures.",
            "Assisted with cleaning and inspecting aircraft seat belts before their return to service.",
            "Developed an understanding of inspection intervals, traceability requirements, serial-number recording, and expiry-date documentation used for safety equipment.",
          ],
        },
        {
          title: "Engine Module Workshop",
          bullets: [
            "Gained exposure to CFM56, LEAP, V2500, and Rolls-Royce Trent 700 gas turbine engines used within the SriLankan Airlines fleet.",
            "Studied two-spool and three-spool turbofan engine operation, including compressor stages, combustors, turbines, bypass flow, and shaft arrangements.",
            "Learned how aircraft engines are started using pneumatic power supplied by the auxiliary power unit, another operating engine, or ground equipment.",
            "Observed a complete Rolls-Royce Trent 700 fan-blade replacement on an Airbus A330 engine.",
            "Observed engine and APU borescope inspections used to identify cracks, corrosion, wear, and foreign-object damage.",
            "Became familiar with the Aircraft Maintenance Manual, particularly ATA Chapter 72 relating to engine maintenance.",
            "Studied engine fuel and oil-system components, including low- and high-pressure fuel pumps, the fuel-cooled oil cooler, air–oil heat exchanger, fuel-metering unit, and electronic engine controller.",
            "Developed an understanding of active clearance-control systems, compressor bleed systems, stall and surge prevention, and accessory gearbox operation.",
          ],
        },
        {
          title: "Paint and Composite Workshop",
          bullets: [
            "Observed carbon- and glass-fibre component repairs using vacuum-bagging and wet-layup methods.",
            "Studied the functions of peel ply, perforated release film, bleeder fabric, separator film, breather layers, heat blankets, and vacuum systems.",
            "Observed the repair of an aircraft belly panel using a carbon-fibre repair patch and controlled curing procedures.",
            "Assisted with surface preparation, sanding, painting, resin application, corrosion protection, and the repair of non-structural cabin components.",
            "Gained exposure to plastic-welding methods used to repair damaged cabin and lavatory components.",
            "Supported modification work for the installation of a cabin Wi-Fi module and the replacement of a cockpit USB connection with a USB Type-C port.",
            "Observed the preparation and repainting of flap-track fairings and the repair of emergency-slide casings.",
          ],
        },
        {
          title: "Structural Workshop",
          bullets: [
            "Gained exposure to structural inspection, damage assessment, component fabrication, and repair of aircraft ribs, spars, stringers, skin panels, brackets, and control surfaces.",
            "Observed the permanent repair of an Airbus A321 nose-section dent caused by a bird strike.",
            "Followed the repair process from visual inspection and Structural Repair Manual consultation to damaged-material removal, doubler fabrication, riveting, corrosion protection, and repainting.",
            "Learned how rivet pitch, edge distance, rivet size, and repair geometry are determined using approved structural-repair documentation.",
            "Observed the replacement of an engine C-duct fairing bracket and the repair of an aircraft slat.",
            "Gained familiarity with sheet-metal rolling, drilling, bending, hydraulic pressing, welding, riveting, and structural-forming equipment.",
            "Studied aircraft fasteners including solid-shank, blind, tubular, CherryMAX, and CherryLOCK rivets.",
            "Received exposure to cockpit flight controls, flight displays, flight computers, and electronic equipment located below the cockpit deck.",
          ],
        },
        {
          title: "Non-Destructive Testing Workshop",
          bullets: [
            "Developed practical knowledge of liquid penetrant testing, eddy-current testing, and magnetic-particle inspection.",
            "Observed the inspection of aircraft wheel hubs, wheel bolts, engine-mounting bolts, torque bars, turbine blades, landing-gear parts, and structural components.",
            "Learned the surface preparation, penetrant application, dwell time, cleaning, drying, developer application, ultraviolet inspection, and post-cleaning stages of fluorescent liquid penetrant testing.",
            "Observed eddy-current inspections used to detect surface and near-surface defects in conductive materials.",
            "Became familiar with rotating probes used to inspect wheel-hub bolt holes and rotating platforms used for wheel-hub examination.",
            "Studied magnetic flux leakage and magnetic particles used to identify discontinuities in ferromagnetic components.",
            "Gained an understanding of how NDT results are interpreted and documented before components are approved for further maintenance or service.",
          ],
        },
        {
          title: "Accessories Workshop",
          bullets: [
            "Assisted with the cleaning and servicing of aircraft environmental-control-system heat exchangers.",
            "Gained exposure to alkaline cleaning, high-pressure washing, steam cleaning, compressed-air drying, surface cleaning, and oven drying.",
            "Assisted with the calibration of a rudder actuator using a hydraulic test rig and compared measured displacement values with manufacturer specifications.",
            "Participated in the disassembly, cleaning, O-ring replacement, reassembly, and preparation of cargo-bay roller assemblies.",
            "Gained an understanding of the repair, calibration, and overhaul of line-replaceable units, hydraulic components, lavatory equipment, and cargo-handling devices.",
          ],
        },
        {
          title: "Base Maintenance and Hangar Operations",
          bullets: [
            "Observed scheduled aircraft maintenance activities inside narrow-body and wide-body hangars.",
            "Gained exposure to A-check and C-check procedures, aircraft jacking, engine inspections, borescope inspections, aircraft washing, paint removal, structural work, and cabin maintenance.",
            "Observed an ongoing 2C-check maintenance programme on an Airbus A330 aircraft.",
            "Learned how engineering teams, workshops, planners, technicians, and inspectors coordinate during heavy-maintenance activities.",
            "Developed an understanding of hangar access control, work-area safety, component traceability, approved documentation, and certification requirements.",
          ],
        },
        {
          title: "Aircraft Battery Maintenance",
          bullets: [
            "Gained exposure to the maintenance of aircraft Nickel–Cadmium batteries used for APU starting and emergency electrical power.",
            "Studied battery inspection, condition recording, charging, controlled discharging, capacity testing, electrolyte servicing, terminal inspection, and cell replacement.",
            "Learned about battery construction, charging procedures, workshop safety, and the importance of following the Component Maintenance Manual.",
          ],
        },
        {
          title: "Engineering Operations and Professional Development",
          bullets: [
            "Developed an understanding of line maintenance, base maintenance, Approved Maintenance Organisation operations, and Continuing Airworthiness Management Organisation responsibilities.",
            "Followed aviation safety practices involving personal protective equipment, restricted-area access, chemical handling, compressed gases, equipment operation, and waste disposal.",
            "Gained experience working with Aircraft Maintenance Manuals, Structural Repair Manuals, Component Maintenance Manuals, part numbers, serial numbers, and maintenance records.",
            "Strengthened communication, teamwork, adaptability, time management, attention to detail, and professional discipline through interaction with engineers, technicians, supervisors, and maintenance planners.",
          ],
        },
      ],
    },
    {
      id: "falcon-e-racing",
      images: [
        { src: "assets/images/experience/falcon/fss-2026-rear-wing.webp", caption: "E2\u2019s rear wing at Formula Student Spain 2026" },
        { src: "assets/images/experience/falcon/e2-night.webp", caption: "E2 with its completed aerodynamic package" },
        { src: "assets/images/experience/falcon/fss-2026-car-14.webp", caption: "Car 14, representing Sri Lanka and the University of Moratuwa" },
        { src: "assets/images/experience/falcon/vehicle-launch.webp", caption: "E2 vehicle launch — Unleashed 2G" },
        { src: "assets/images/experience/falcon/e2-track.webp", caption: "E2 during track testing" },
        { src: "assets/images/experience/falcon/e2-runway.webp", caption: "E2 at the runway test venue" },
        { src: "assets/images/experience/falcon/fss-2026-pit-straight.webp", caption: "E2 at Formula Student Spain 2026, Circuit de Barcelona-Catalunya" },
      ],
      detailPage: "falcon-e-racing.html",
      detailPageLabel: "View Full Experience",
      type: "Engineering Team",
      position: "Aerodynamics Engineer",
      organisation: "Falcon E Racing | Sri Lanka’s First Formula Student Car Project",
      period: "University Project",
      summary: [
        "Served as an Aerodynamics Engineer for Falcon E Racing, Sri Lanka’s first Formula Student car project, leading the aerodynamic package development for the team’s second vehicle, E2. My work covered CFD-based aerodynamic optimisation, composite manufacturing, wing construction, assembly, and vehicle integration.",
        "<strong>E2 placed 28th overall among 45 electric vehicle teams at Formula Student Spain 2026</strong>, held at the Circuit de Barcelona-Catalunya in August 2026.",
      ],
      details: [
        {
          title: "Aerodynamic Development",
          paragraphs: [
            "Served as an Aerodynamics Engineer for Falcon E Racing, Sri Lanka’s first Formula Student car project, and led the aerodynamic package development for the team’s second vehicle, E2. My role covered the complete development cycle, from aerodynamic concept generation and CFD-based optimisation to composite manufacturing, assembly, and vehicle integration.",
            "A major part of my work involved leading the aerodynamic design and optimisation of a four-element front wing using two-dimensional steady-state CFD simulations in ANSYS Fluent. The computational domain incorporated the front section of the tyre with a rotating-wall boundary condition to represent the interaction between the front-wing wake and tyre flow field more accurately.",
            "I applied Multi-Objective Genetic Algorithm optimisation to investigate the influence of key design variables, including angle of attack, ground clearance, element gaps, and overlaps. The optimisation aimed to maximise downforce and aerodynamic efficiency while directing airflow over and around the front tyre to reduce wake formation and tyre-induced drag. The simulation results supported data-driven decisions throughout the front-wing development process.",
            "I also led the design and development of the wider aerodynamic package, including the front wing, rear wing, aerodynamic body elements, and their integration with the vehicle. The designs were evaluated by considering downforce generation, drag, aerodynamic balance, structural feasibility, manufacturing limitations, ground clearance, and Formula Student regulations.",
          ],
        },
        {
          title: "Manufacturing, Construction, and Assembly",
          paragraphs: [
            "My responsibilities extended beyond simulation and design. I led the manufacturing and assembly activities, including:",
          ],
          bullets: [
            "Fabrication and preparation of fibreglass moulds.",
            "Mould surface preparation and application of release systems.",
            "Carbon-fibre layup and composite component fabrication.",
            "Production of 3D-printed aerofoil ribs.",
            "Construction of the front and rear wing elements.",
            "Alignment and assembly of multi-element wing sections.",
            "Installation and integration of the completed aerodynamic package with the vehicle.",
          ],
        },
        {
          title: "Skills Developed",
          paragraphs: [
            "This experience gave me responsibility for the complete aerodynamic development cycle: conceptual design, CAD modelling, CFD simulation, numerical optimisation, composite manufacturing, assembly, and vehicle integration. It strengthened my expertise in computational aerodynamics, ANSYS Fluent, CAD, composite fabrication, design optimisation, technical leadership, teamwork, and multidisciplinary engineering decision-making.",
          ],
        },
      ],
    },
    {
      id: "temporary-instructor",
      images: [
        { src: "assets/images/experience/moratuwa/instructor-portrait.webp", caption: "Department of Mechanical Engineering, University of Moratuwa" },
      ],
      type: "Academic Experience",
      position: "Temporary Instructor (equivalent to Graduate Teaching Assistant)",
      organisation: "Department of Mechanical Engineering, University of Moratuwa",
      period: "July 2026 — Present",
      summary: [
        "I currently work full-time as a Temporary Instructor in the Department of Mechanical Engineering at the University of Moratuwa, supporting undergraduate teaching, practical sessions, tutorials, laboratory activities, student assessments, and technical guidance across core mechanical engineering subjects.",
        "I am assigned to the following modules:",
      ],
      responsibilities: [
        "ME2024 – Manufacturing Processes",
        "ME1823 – Basic Engineering Thermodynamics",
        "ME2093 – Mechanics of Machines I",
        "ME4220 – Principles of Naval Architecture",
        "ME4162 – Flight Dynamics and Control",
      ],
      closing: [
        "<strong>New Flight Dynamics practical:</strong> I designed a new laboratory practical for ME4162 based on the experimental flight-testing method from my final-year research. Students extract an aircraft\u2019s dynamic characteristics from real flight data, adding an experimental element to practicals that were previously simulation-based. It has been approved for future batches.",
        "<strong>Guiding junior students:</strong> I also guide junior aeronautical batches in glider and UAV development, from design to fabrication.",
        "This experience has strengthened my technical knowledge, communication, teaching, and problem-solving skills while allowing me to guide students in applying theoretical engineering concepts to practical problems.",
      ],
      achievements: [
        "Strengthened my technical communication, teaching, organisation, and engineering problem-solving skills.",
      ],
    },
    {
      id: "sasnaka-foundation",
      images: [
        { src: "assets/images/experience/sasnaka/classroom-lesson.webp", caption: "Explaining a problem at the board", fit: "contain" },
        { src: "assets/images/experience/sasnaka/one-to-one.webp", caption: "Working through a mathematics problem one-to-one", fit: "contain" },
        { src: "assets/images/experience/sasnaka/geometry-lesson.webp", caption: "Teaching a geometry lesson", fit: "contain" },
        { src: "assets/images/experience/sasnaka/board-calculation.webp", caption: "Working through a calculation on the board", fit: "contain" },
        { src: "assets/images/experience/sasnaka/class-exercise.webp", caption: "Students working on an exercise in class", fit: "contain" },
        { src: "assets/images/experience/sasnaka/teaching-fractions.webp", caption: "Teaching fractions during a Sasnaka Foundation school program", fit: "contain" },
        { src: "assets/images/experience/sasnaka/group-work.webp", caption: "Guiding a small group", fit: "contain" },
        { src: "assets/images/experience/sasnaka/small-group.webp", caption: "Small-group mathematics session", fit: "contain" },
        { src: "assets/images/experience/sasnaka/school-group.webp", caption: "Volunteers and students after a school program", fit: "contain" },
        { src: "assets/images/experience/sasnaka/school-visit.webp", caption: "Volunteers and students during a school visit", fit: "contain" },
        { src: "assets/images/experience/sasnaka/class-group.webp", caption: "With students and teachers in the classroom", fit: "contain" },
        { src: "assets/images/experience/sasnaka/classroom-group.webp", caption: "With students after a session", fit: "contain" },
        { src: "assets/images/experience/sasnaka/volunteer-team.webp", caption: "The volunteer teaching team", fit: "contain" },
        { src: "assets/images/experience/sasnaka/volunteer-team-2.webp", caption: "The volunteer team at a school visit", fit: "contain" },
      ],
      type: "Volunteer Experience",
      position: "Volunteer Mathematics Teacher",
      organisation: "Sasnaka Foundation, Sri Lanka",
      period: "2022 — 2023",
      summary: [
        "My education was funded by Sri Lanka\u2019s free education system, and I have always felt a responsibility to give back. I volunteered with the Sasnaka Foundation, a Sri Lankan educational charity, teaching mathematics to Ordinary Level students in schools that were short of mathematics teachers.",
      ],
      responsibilities: [
        "Taught mathematics in two-day school programs as part of a volunteer team.",
        "Planned quizzes, games, and teaching materials with the team before each visit.",
        "Used the games to work through mathematical problems and encourage students to ask questions.",
      ],
      closing: [
        "Students often felt comfortable enough to ask us questions they would otherwise have kept to themselves. That experience still shapes how I teach and guide students today.",
      ],
    },
    {
      id: "aeronautical-society",
      images: [
        { src: "assets/images/experience/society/bcas-crest.webp", caption: "Bandaranayake College Aeronautical Society" },
      ],
      type: "Student Society",
      position: "Senior Member of the Aeronautical Society",
      organisation: "Bandaranayake College, Gampaha",
      period: "2017 — 2020",
      summary: [
        "Served as a Senior Member of the Aeronautical Society at Bandaranayake College from 2017 to 2020, gaining foundational experience in RC aircraft flying, basic aerodynamics, flight controls, and electronics.",
      ],
      responsibilities: [
        "Built an F450 quadcopter using a DJI NAZA-M Lite flight controller.",
        "Fabricated RC aircraft models including an F-22 Raptor and Blu Baby.",
      ],
      achievements: [
        "These early hands-on projects played an important role in developing my interest in aeronautical engineering and practical aircraft systems.",
      ],
    },
  ],

  // Projects grouped by category. Each project supports a detailed modal view.
  // Content sourced from the project portfolio document.
  projectCategories: [
    {
      category: "Flight Dynamics & Simulation",
      // Single full-width card \u2014 the write-up is long enough to need the room.
      layout: "single",
      projects: [
        {
          id: "fyp-uav",
          title:
            "Design and Development of a Framework for Flight Dynamics and Control for Small Conventional Surveillance UAVs",
          summary:
            "Final-year research connecting UAV geometric design to real flight-dynamic behaviour through parametric sensitivity analysis, fabrication, flight testing, and modal identification.",
          // Shown on the home-page card in place of the one-line summary.
          cardSummary: [
            "Using a modular UAV design framework developed by a teammate, I investigated the flight dynamics of small conventional fixed-wing UAVs through AVL-based stability analysis, geometric sensitivity studies, aircraft fabrication, onboard flight-data acquisition, and system identification. The project evaluated key dynamic modes, investigated how aircraft design parameters influence stability, and compared predicted responses with flight-test data obtained from instrumented UAV platforms.",
            "My work included the parametric sensitivity study, a sensitivity-guided method for tuning flying qualities, designing and fabricating two UAVs (one with a 2.5 m wingspan), integrating an APM 2.8 flight controller, and developing an Arduino-based IMU and SD-card data-logging system. Flight responses were processed using FFT and Prony analysis to estimate modal characteristics and validate the predicted short-period behaviour using experimental flight data with the use of MATLAB.",
          ],
          tools: ["Python", "AVL", "ArduPilot", "Arduino", "MATLAB", "Prony\u2019s Method"],
          image: "assets/images/projects/fyp/g1.webp",
          // Wide shot \u2014 fit it whole rather than cropping to fill the panel.
          imageFit: "contain",
          detailPage: "final-year-project.html",
          detailPageLabel: "Explore the full project",
          // Card button opens the detail page instead of the modal.
          cardLinksToPage: true,
          objectives: [
            "Identify how geometric and mass-related design parameters influence the short-period, phugoid, Dutch-roll, roll-subsidence, and spiral modes.",
            "Improve inherent stability through airframe geometry before relying on stability-augmentation systems.",
            "Fabricate, instrument, and flight-test a fixed-wing UAV to compare the numerical predictions with measured flight data.",
          ],
          challenges:
            "The fabricated UAV showed roll-related instability and needed frequent corrective pilot inputs, making a clean natural response after an elevator doublet hard to capture. Structural vibration affecting the IMU, control-surface backlash, servo delay, wind disturbance, a limited flying area and take-off distance, and damage during repeated test attempts all reduced the reliability of the modal identification. The APM 2.8 sampling rate and onboard memory were also insufficient for resolving rapid short-period oscillations.",
          methodology:
            "The team\u2019s Python-based framework automatically updated the UAV geometry, generated AVL input files, executed AVL, extracted stability derivatives and eigenvalues, identified the dynamic modes, and computed natural frequencies, damping ratios, and time constants for every configuration \u2014 allowing many geometries to be swept without preparing separate models by hand. Normalised sensitivity, the percentage change in a dynamic characteristic per one-percent change in a parameter, was used to compare parameters with different units and ranges. A 2.5 m-span UAV was then fabricated using carbon-fibre spar tubes, laser-cut plywood ribs, a welded aluminium wing box, and a 3D-printed fuselage pod, and integrated with an APM 2.8 running ArduPilot fixed-wing firmware. After the APM logging proved insufficient, an independent Arduino Nano, IMU, and SD-card system with Kalman filtering and a toggle-switch input marker was developed, and a stable Blu-Baby RC aircraft was added as a second validation platform. Recorded pitch-angle and pitch-rate responses were windowed and analysed using FFT and Prony\u2019s method.",
          technologies: [
            "Python",
            "AVL (Athena Vortex Lattice)",
            "ArduPilot / Mission Planner",
            "Arduino Nano + IMU",
            "Kalman Filtering",
            "FFT and Prony\u2019s Method",
            "Composite and 3D-Printed Fabrication",
          ],
          outcomes:
            "Horizontal tail volume ratio proved the most effective short-period tuning parameter \u2014 a 1% increase raised short-period natural frequency by roughly 1.03% and damping ratio by roughly 0.68%. Wing dihedral dominated the spiral mode: increasing it from about 0\u00b0 to 8\u00b0 cut the spiral time constant from roughly 40.2 s to 3.0 s, a reduction greater than 92%. A 1% increase in wing aspect ratio raised phugoid natural frequency by about 0.2429%. The short-period response was successfully identified from the Blu-Baby flight data and compared against the numerical prediction, while the slower phugoid mode could not be reliably extracted within the available undisturbed flight time.",
          gallery: [
            "assets/images/projects/fyp/uav-field.webp",
            "assets/images/projects/fyp/uav-front.webp",
            "assets/images/projects/fyp/wing-ribs.webp",
            "assets/images/projects/fyp/printed-pod.webp",
            "assets/images/projects/fyp/printed-parts.webp",
            "assets/images/projects/fyp/blubaby-flight.webp",
            "assets/images/projects/fyp/team-presentation.webp",
            "assets/images/projects/fyp/poster.webp",
          ],
        },
      ],
    },
    {
      category: "Aerodynamics & CFD",
      // Single full-width cards, matching the other project sections.
      layout: "single",
      projects: [
        {
          id: "nrel-s809",
          title: "CFD Analysis and Validation of the NREL S809 Aerofoil",
          summary:
            "Two-dimensional ANSYS Fluent study of the NREL S809 wind-turbine aerofoil from 0\u00b0 to 20\u00b0 angle of attack, validated against published research data.",
          cardSummary: [
            "Conducted a two-dimensional CFD analysis of the NREL S809 wind-turbine aerofoil using ANSYS Fluent. A structured C-type mesh was developed, followed by grid-independence and convergence studies. The lift, drag, lift-to-drag ratio, pressure distribution, and flow-separation behaviour were evaluated from 0° to 20° angle of attack and validated against published research data.",
          ],
          tools: ["ANSYS Fluent", "CFD", "Structured Meshing", "k–ε Model", "Grid Independence"],
          image: "assets/images/projects/cfd/s809-01.webp",
          imageFit: "contain",
          detailPage: "nrel-s809-cfd.html",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
          objectives: [
            "Establish a validated baseline CFD model of the unslotted NREL S809 aerofoil that can later be extended to passive flow-control concepts.",
            "Evaluate lift, drag, lift-to-drag ratio, pressure distribution, and flow separation from 0\u00b0 to 20\u00b0 angle of attack.",
            "Compare the predicted aerodynamic coefficients against published reference data.",
          ],
          challenges:
            "Obtaining stable convergence at higher angles of attack was the main difficulty, because separated flow is highly unsteady and a steady-state solver cannot fully represent it \u2014 more iterations were needed near stall. Developing the structured near-wall mesh was also challenging, as the required y+ condition had to be balanced against skewness and orthogonality, and several bias factors were tested before an acceptable first-layer height and overall mesh quality were reached.",
          methodology:
            "A large C-type domain was built around a 600 mm chord aerofoil at a Reynolds number of 1 \u00d7 10\u2076, corresponding to an inlet velocity of 24.34 m/s, and meshed with structured quadrilaterals concentrated near the surface and in the downstream wake. The final mesh contained approximately 234,400 elements with a measured first-layer height of about 0.736 mm, selected after a grid-independence study showed the aerodynamic coefficients stabilising beyond roughly 200,000 elements. The standard k\u2013\u03b5 turbulence model with standard wall functions was used alongside a velocity inlet, pressure outlet, no-slip aerofoil wall, coupled pressure\u2013velocity solution, second-order pressure and momentum discretisation, least-squares cell-based gradients, and convergence criteria of 10\u207b\u2074. Angle of attack was varied in 2\u00b0 increments by resolving the constant inlet velocity into horizontal and vertical components.",
          technologies: [
            "ANSYS Fluent",
            "Structured C-Type Meshing",
            "k\u2013\u03b5 Turbulence Model",
            "Grid-Independence Study",
          ],
          outcomes:
            "Lift increased with angle of attack to a maximum coefficient of approximately 1.20 near 14\u00b0 before separation developed and the aerofoil entered stall, with the maximum lift-to-drag ratio occurring at approximately 6\u00b0. Lift predictions agreed well with the published reference across most of the tested range, while larger drag deviations appeared at some intermediate and high angles \u2014 attributed mainly to mesh distribution, near-wall treatment, turbulence modelling, and the limits of a steady-state model close to stall. The study recommended the k\u2013\u03c9 SST model with a finer near-wall mesh at y+ close to one, and rotating the aerofoil geometry rather than the inlet-velocity direction, for future work.",
          gallery: [
            "assets/images/projects/cfd/pressure-contour.webp",
            "assets/images/projects/cfd/velocity-contour-high-aoa.webp",
            "assets/images/projects/cfd/mesh-overview.webp",
            "assets/images/projects/cfd/mesh-near-wall.webp",
            "assets/images/projects/cfd/domain-boundary-conditions.webp",
            "assets/images/projects/cfd/cl-convergence.webp",
            "assets/images/projects/cfd/cd-convergence.webp",
            "assets/images/projects/cfd/ld-convergence.webp",
            "assets/images/projects/cfd/residuals.webp",
          ],
        },
        {
          id: "fs-front-wing",
          title: "Four-Element Formula Student Front Wing Optimisation",
          summary:
            "CFD-driven aerodynamic design of a four-element front wing for Falcon E Racing\u2019s E2 vehicle, optimised using a Multi-Objective Genetic Algorithm.",
          cardSummary: [
            "Aerodynamically designed and optimised a four-element front wing for the Formula Student car using two-dimensional steady-state CFD simulations in ANSYS Fluent, developed within the regulation-defined 250 mm height limit for aerodynamic devices ahead of the front tyre. The computational domain included the front section of the tyre with a rotating-wall boundary condition, capturing the interaction between the front-wing wake, ground effect, and tyre flow field. The k\u2013\u03c9 SST turbulence model was used so the boundary layer across each slot gap was resolved rather than modelled.",
            "A staged Multi-Objective Genetic Algorithm process optimised ground clearance and angles of attack, then the element gaps, then the overlaps, repeating until the downforce converged. The final configuration generated 227.49 N/m of downforce against 44.9 N/m of drag \u2014 an aerodynamic efficiency of C\u2097/C\u2094 = 5.066 \u2014 while directing airflow over the front tyre to reduce wake formation and tyre-induced drag.",
          ],
          tools: ["ANSYS Fluent", "MOGA", "k\u2013\u03c9 SST", "CAD", "Carbon Fibre"],
          image: "assets/images/projects/falcon-aero/cfd-multi-element.webp",
          imageFit: "contain",
          detailPage: "falcon-e-racing.html#aerodynamic-design",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
          objectives: [
            "Maximise downforce and aerodynamic efficiency from a four-element front wing within Formula Student regulations.",
            "Direct airflow over and around the front tyre to reduce wake formation and tyre-induced drag.",
            "Carry the design through composite manufacture to integration with the vehicle.",
          ],
          challenges:
            "Representing the interaction between the front-wing wake and the tyre flow field meant including the front section of the tyre in the computational domain with a rotating-wall boundary condition. The geometry also had to remain feasible for hand-layup composite manufacture and compliant with Formula Student ground-clearance and packaging rules.",
          methodology:
            "Two-dimensional steady-state CFD simulations in ANSYS Fluent, with the tyre represented by a rotating-wall boundary condition, were driven by Multi-Objective Genetic Algorithm optimisation across angle of attack, ground clearance, element gaps, and overlaps. The resulting geometry was taken through fibreglass mould fabrication, mould preparation and release systems, carbon-fibre layup, production of 3D-printed aerofoil ribs, wing-element construction, multi-element alignment and assembly, and final integration with the vehicle.",
          technologies: [
            "ANSYS Fluent",
            "Multi-Objective Genetic Algorithm",
            "CAD",
            "Carbon-Fibre Composite Manufacturing",
          ],
          outcomes:
            "The simulation results supported data-driven decisions throughout front-wing development, and the wider aerodynamic package \u2014 front wing, rear wing, and aerodynamic body elements \u2014 was manufactured and integrated onto E2, the second vehicle built by Sri Lanka\u2019s first Formula Student car project.",
          gallery: [
            "assets/images/projects/falcon-aero/cfd-wing-tyre.webp",
            "assets/images/projects/falcon-aero/cfd-wing-contour.webp",
            "assets/images/projects/falcon-aero/cfd-tyre-domain.webp",
            "assets/images/projects/falcon-aero/front-wing-cad.webp",
            "assets/images/projects/falcon-aero/moga-design-table.webp",
            "assets/images/projects/falcon-aero/downforce-convergence.webp",
            "assets/images/experience/falcon/wing-assembly.webp",
          ],
        },
        {
          id: "2m-glider",
          title: "2m Glider Project",
          summary:
            "Design and fabrication of a powered RC glider that climbs on a tractor-propeller system before transitioning into efficient controlled flight, sized in MATLAB and XFLR5 around the NACA 6415 aerofoil.",
          cardSummary: [
            "Designed and fabricated a powered RC glider capable of climbing using a tractor-propeller system and transitioning into efficient controlled flight. MATLAB and XFLR5 were used for lift estimation, aerofoil comparison, finite-wing analysis, and performance calculations, leading to the selection of the NACA 6415 aerofoil, an aspect ratio of 13, and a taper ratio of 0.6. The aircraft was built using KT board, laser-cut balsa ribs, carbon-fibre spars, and heat-shrink covering, with a four-channel control system and brushless electric propulsion.",
          ],
          tools: ["MATLAB", "XFLR5", "NACA 6415", "RC Aircraft Design", "Flight Testing"],
          image: "assets/images/projects/2m-glider/2mg.webp",
          imageFit: "contain",
          detailPage: "2m-glider.html",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
        },
        {
          id: "wind-tunnel-glider",
          title: "Wind-Tunnel Testing of a Small-Scale Glider",
          summary:
            "Designed a 40 cm wingspan glider, using XFLR5 for aerofoil selection and MATLAB for finite-wing analysis and tail sizing. The glider was 3D printed and tested in a wind tunnel from \u22123\u00b0 to 11\u00b0, and its measured lift and drag were compared with predictions. The best measured lift-to-drag ratio was 6.04 at 10\u00b0.",
          tools: ["XFLR5", "MATLAB", "3D Printing", "Wind-Tunnel Testing"],
          // Two or more images turn the card picture into a slideshow.
          images: [
            { src: "assets/images/projects/wind-tunnel-glider/wind-tunnel-test.webp", caption: "The small-scale glider mounted on the test rig at the wind tunnel", position: "center 15%" },
            { src: "assets/images/projects/wind-tunnel-glider/wing-cad.webp", caption: "CAD model of the glider wing structure", fit: "contain" },
          ],
          detailPage: "wind-tunnel-glider.html",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
        },
      ],
    },
    {
      category: "Propulsion & Thermofluids",
      // Single full-width cards, matching the other project sections.
      layout: "single",
      projects: [
        {
          id: "propeller-bet",
          title: "Propeller Design Using Blade Element Theory",
          summary:
            "Design of a twin two-bladed propeller system for a 1,500 kg aircraft, sized with an iterative MATLAB Blade Element Theory model and modelled in SolidWorks.",
          cardSummary: [
            "Designed a twin two-bladed propeller system for a 1,500 kg aircraft using Blade Element Theory. Developed a MATLAB-based iterative model to determine blade chord, twist, thrust, torque, and efficiency, selected the NACA 6415 aerofoil, and created the final 3D propeller model in SolidWorks. The completed design achieved the required take-off thrust with an estimated efficiency of approximately 75.9%.",
          ],
          tools: ["MATLAB", "Blade Element Theory", "SolidWorks", "NACA 6415", "Momentum Theory"],
          image: "assets/images/projects/propeller/p1.webp",
          imageFit: "contain",
          detailPage: "propeller-design.html",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
          objectives: [
            "Size a twin two-bladed propeller system to take a 1,500 kg aircraft to a 220 km/h take-off speed within a 1 km sea-level runway.",
            "Determine blade chord, twist, thrust, torque, and efficiency distributions along the span.",
            "Produce a manufacturable 3D propeller model from the calculated geometry.",
          ],
          challenges:
            "Blade-tip speed had to be limited to Mach 0.74 to avoid excessive compressibility effects, noise, and efficiency loss. That capped the propeller radius at roughly 0.78 m, so the required blade loading had to be met through the chord and twist distributions rather than through diameter.",
          methodology:
            "Total thrust demand was derived from aircraft acceleration, aerodynamic drag, and the assumed climb angle at take-off, giving approximately 8.1 kN overall and about 4.05 kN per propeller. With a 6,000 rpm engine and a 1:2 reduction gearbox producing 3,000 rpm at the propeller, the aerodynamic portion of each blade was divided into 20 radial elements. A MATLAB routine seeded axial and tangential induction velocities, computed the local flow conditions, thrust, and torque for each element, then updated the inductions using momentum-theory relationships until successive values fell within a convergence tolerance of 10\u207b\u2075. NACA 6415 was selected after comparing several sections, producing a high lift coefficient at comparatively low drag (C_L = 1.791, C_D = 0.02515 at roughly 13\u00b0 angle of attack). The final geometry was lofted in SolidWorks through aerofoil sections scaled to the local chord and rotated to the calculated pitch angle, then patterned into a two-bladed hub.",
          technologies: [
            "MATLAB",
            "Blade Element Theory",
            "Momentum Theory",
            "SolidWorks",
            "NACA 6415 Aerofoil",
          ],
          outcomes:
            "The first blade element converged after 12 iterations and most others within 7 to 11. Each propeller produced approximately 4,134 N of thrust and 1,059 Nm of torque, giving about 8,264 N and 2,118 Nm for the pair \u2014 slightly above the 8.1 kN requirement. The design achieved an advance ratio of about 0.783, thrust coefficient 0.228, torque coefficient 0.0374, power coefficient 0.235, propeller efficiency of approximately 75.9%, and a required engine power of about 332.7 kW.",
          gallery: [
            "assets/images/projects/propeller/propeller-hub.webp",
          ],
        },
      ],
    },
    {
      category: "Structures & FEA",
      // Single full-width cards — both write-ups need the room.
      layout: "single",
      projects: [
        {
          id: "sailplane-wing",
          title: "Design of a Sailplane with a Semi-Monocoque Wing",
          summary:
            "Aerodynamic, structural, and manufacturing design of a high-performance sailplane wing for a 300 kg aircraft, taken from aerofoil selection through to a complete SolidWorks assembly.",
          cardSummary: [
            "Designed a high-performance sailplane wing by integrating aerodynamic optimization, analytical structural design, material selection, and manufacturing planning. XFLR5 and MATLAB were used to compare aerofoils, optimize the aspect and taper ratios, evaluate glide performance and longitudinal stability, and determine spanwise lift, drag, shear, bending, and torsional loads.",
            "Analytical methods were then applied to size the dual-spar wing structure and assess spar stresses, deflection, shear flow, skin buckling, ribs, and stringers. The project also included a Design for X phase covering material availability, manufacturability, component fabrication, joining methods, assembly sequence, and the development of the complete wing model in SolidWorks.",
          ],
          tools: ["XFLR5", "MATLAB", "SolidWorks", "Semi-Monocoque", "Aluminium Alloys"],
          image: "assets/images/projects/sailplane/wing2.webp",
          imageFit: "contain",
          detailPage: "sailplane-wing.html",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
          objectives: [
            "Size a high-performance sailplane wing for a 300 kg aircraft from aerofoil selection through to a manufacturable assembly.",
            "Establish the spanwise load distributions and size the dual-spar structure against them.",
            "Carry the design through material selection, buckling evaluation, and a manufacturing and assembly plan.",
          ],
          challenges:
            "Aerodynamic efficiency, structural mass, and manufacturability pull against each other: a high aspect ratio improves glide performance but raises root bending moments and tip deflection, while the thin skins that keep mass down are the panels most at risk of compression buckling.",
          methodology:
            "Seven glider aerofoils were compared in XFLR5 before selecting the WORTMANN FX 76-MP-120. MATLAB programs swept aspect and taper ratios through the finite-wing lift slope and Oswald efficiency factor, then produced the spanwise lift, weight, drag, shear, bending, and torsional distributions. The dual-spar wing box was sized using the lumped-area method, with plate-buckling equations setting stringer spacing.",
          technologies: ["XFLR5", "MATLAB", "SolidWorks", "Lumped-Area Method", "Aluminium 5056-H18", "Aluminium 2024-T3"],
          outcomes:
            "The selected aerofoil reached a two-dimensional lift-to-drag ratio of about 192.6, with the finite wing peaking near 18.83 at 5.5°. Best-glide speed came out at roughly 17.94 m/s against a theoretical 17.98 m/s. The two spars weighed about 41.71 kg before lightening holes, with a predicted tip deflection of 0.5848 m against a 0.8 m limit.",
        },
        {
          id: "fs-front-wing-structure",
          title: "Structural Design and Fabrication of a Four-Element Front Wing",
          summary:
            "Lightweight carbon-composite structure for the Formula Student front wing, designed to hold the optimised aerofoil geometry under aerodynamic load.",
          cardSummary: [
            "Designed and fabricated the structural members of the four-element front wing with the objective of achieving a lightweight yet sufficiently stiff assembly capable of maintaining the optimised aerodynamic shape under load. Each aerofoil element combined upper and lower carbon-fibre skins, internal 3D-printed PLA ribs, and 3 mm laser-cut aluminium spars acting as the primary spanwise load-bearing members.",
            "The skins were produced through a purpose-developed wet-layup process using 3D-printed moulds sanded to 1200 grit, combined fast- and slow-curing resin systems, and vacuum bagging to consolidate the laminate and hold the aerofoil profile through cure. PVC-board endplates with laser-cut honeycomb patterns and acrylic collars at the bolted joints completed the assembly.",
          ],
          tools: ["Carbon Fibre", "Wet Layup", "Vacuum Bagging", "SolidWorks", "3D Printing"],
          image: "assets/images/projects/falcon-aero/fw1.webp",
          imageFit: "contain",
          detailPage: "falcon-e-racing.html#front-wing-structure",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
        },
        {
          id: "fs-rear-wing-structure",
          title: "Structural Design and Fabrication of the Rear Wing",
          summary:
            "Four-element rear wing built as a lightweight semi-monocoque assembly with sandwich-panel endplates and integrated mounting ribs.",
          cardSummary: [
            "Designed the rear wing as a lighter and less structurally complex assembly than the front wing, while retaining enough stiffness to hold the required aerodynamic geometry under load. Four aerofoil elements were connected by two endplates, each element built from internal spars, ribs, and skin panels to form a lightweight semi-monocoque structure that transfers load into the vehicle mounting system.",
            "Mounting loads were carried by the first element, whose outer ribs were 3D-printed in PLA while the two inner ribs were laser cut from 6 mm aluminium to stiffen the bracket interfaces. The endplates were built as sandwich panels — two carbon-fibre skins over a honeycomb-patterned PVC core — which cut mass against the previous solid-core design while increasing section stiffness.",
          ],
          tools: ["Carbon Fibre", "Sandwich Panel", "Semi-Monocoque", "SolidWorks", "3D Printing"],
          image: "assets/images/projects/falcon-aero/rw1.webp",
          imageFit: "contain",
          detailPage: "falcon-e-racing.html#rear-wing-structure",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
        },
        {
          id: "wing-stress",
          title: "Experimental and Numerical Stress Analysis of a Rectangular Wing",
          summary:
            "Strain-gauge testing and ANSYS Static Structural modelling of a rectangular wing under front- and rear-spar tip loads, used to select a landing-gear mounting location.",
          cardSummary: [
            "Investigated how the location of a concentrated landing-gear-type load affects the stress distribution within a rectangular wing structure, comparing a 133.45 N load applied at the front-spar tip against the same load at the rear-spar tip. The structural response was studied using both experimental strain measurements and finite element analysis, to compare load transfer through the spars, ribs, and skin panels.",
            "Strain-gauge and rosette readings were processed through strain-transformation relationships and Mohr’s circle, while a simplified SolidWorks model was analysed in ANSYS Static Structural after a mesh-independence study. Moving the load aft reduced the maximum measured stress by about 16.5%, and the rear spar was recommended as the more suitable landing-gear mounting location.",
          ],
          tools: ["ANSYS Static Structural", "SolidWorks", "Strain Gauges", "Mohr’s Circle", "Aluminium 6061-T6"],
          image: "assets/images/projects/wing-stress/fea-5.webp",
          imageFit: "contain",
          detailPage: "wing-stress-analysis.html",
          detailPageLabel: "Explore the full project",
          cardLinksToPage: true,
          objectives: [
            "Compare how a concentrated landing-gear-type load transfers through the spars, ribs, and skin when applied at the front- versus rear-spar tip.",
            "Validate a finite element model of the wing against experimental strain measurements.",
            "Recommend the more suitable spar for landing-gear attachment.",
          ],
          challenges:
            "The two methods sample the structure very differently: strain gauges measure local normal strains only at the points where they are installed, while ANSYS reports the maximum equivalent stress anywhere in the model \u2014 including near bolt holes, edges, or concentrated load points where no gauge existed. Reconciling those results was the main source of deviation, particularly for the rear-spar case.",
          methodology:
            "The wing prototype was mounted as a cantilever using the TrueStructures strain measurement system, with uniaxial gauges on the front-spar flanges and rear-spar web and three rectangular rosettes on the front-spar web and the upper and lower skins. Unloaded and loaded voltages were recorded for a 30 lb (133.45 N) load applied at each spar tip and converted into strain and stress using the gauge factor and aluminium material properties; rosette data were processed through strain-transformation relationships and Mohr\u2019s circle to obtain principal strains, principal stresses, principal directions, and maximum in-plane shear stress. A detailed SolidWorks model \u2014 front and rear spars, upper and lower skins, internal ribs, lightening holes, spar flanges, and root mounting holes, with rivets and non-structural details removed \u2014 was assigned Aluminium 6061-T6, imported into ANSYS Static Structural, and meshed with tetrahedral elements after a mesh-independence study, settling at approximately 171,817 elements. The root bolt holes were modelled as fixed supports to represent the experimental clamping arrangement.",
          technologies: [
            "ANSYS Static Structural",
            "SolidWorks",
            "Strain-Gauge Rosettes",
            "Mohr\u2019s Circle",
            "Aluminium 6061-T6",
          ],
          outcomes:
            "The highest measured stress occurred at gauge B on the lower flange of the front spar in both load cases: approximately 69.62 MPa for front-spar loading and 58.16 MPa for rear-spar loading, a reduction of about 16.5% when the load moved aft. The FEA gave 2.422 mm deformation and 74.694 MPa equivalent stress for front-spar loading against 2.491 mm and 77.411 MPa for rear-spar loading, agreeing with experiment to within approximately 7.3% for the front spar and 33.1% for the rear. The rear spar was recommended as the more suitable landing-gear mounting location, with a load-spreading bracket and local reinforcement around the attachment region to control stress concentration.",
        },
      ],
    },
  ],


  memberships: [
    {
      title: "Institution of Mechanical Engineers (IMechE)",
      grade: "Affiliate Student Member",
    },
    {
      title: "Institution of Engineers Sri Lanka (IESL)",
      grade: "Student Member",
    },
  ],

  awards: [
    {
      title: "First Class Division",
      organisation: "University of Moratuwa",
      year: "2026",
      description:
        "BSc (Hons) Mechanical Engineering, specialised in the Aeronautical stream, completed with a First Class Division and a GPA of 3.8/4.00.",
    },
    {
      title: "Dean\u2019s List Recognition",
      organisation: "Faculty of Engineering, University of Moratuwa",
      year: "2022 \u2014 2026",
      description:
        "Named to the Dean\u2019s List for academic performance in Semesters 2, 4, 6, 7, and 8.",
    },
    {
      title: "Island Rank 684 \u2014 G.C.E. Advanced Level",
      organisation: "Bandaranayake College, Gampaha",
      year: "2020",
      description:
        "Two A grades and a B in Combined Mathematics, Physics, and Chemistry, with a Z-score of 2.1187 and an island rank of 684.",
    },
    {
      title: "Nine A Grades \u2014 G.C.E. Ordinary Level",
      organisation: "Bandaranayake College, Gampaha",
      year: "2017",
      description:
        "Completed the G.C.E. Ordinary Level examination with nine A grades.",
    },
    {
      title: "28th Overall, Formula Student Spain 2026",
      organisation: "Falcon E Racing, University of Moratuwa",
      year: "August 2026",
      description:
        "Team result among 45 electric vehicle teams at the Circuit de Barcelona-Catalunya, representing Sri Lanka with E2.",
    },
    {
      title: "Aerodynamics Engineer, Sri Lanka\u2019s First Formula Student Car",
      organisation: "Falcon E Racing, University of Moratuwa",
      year: "E2 Programme",
      description:
        "Led the aerodynamic package development for E2, the second vehicle of Sri Lanka\u2019s first Formula Student car project, from CFD optimisation through composite manufacture to vehicle integration.",
    },
  ],

  // Papers and manuscripts. Update "status" as each one progresses.
  publications: [
    {
      title: "Flight-Test Data Extraction and Comparison with Reduced-Order Model Predictions",
      venue: "Journal of Aeronautics, Astronautics and Aviation",
      status: "In preparation",
      description: "Manuscript on identifying a UAV\u2019s dynamic characteristics from flight data and comparing them with model predictions. Working title.",
    },
  ],

  interests: [
    { name: "Astrodynamics & Cislunar Dynamics", icon: "satellite" },
    { name: "Spacecraft Guidance, Control & Estimation", icon: "robot" },
    { name: "Trajectory Design & Optimisation", icon: "rocket" },
    { name: "Hypersonic Aerodynamics & Atmospheric Entry", icon: "hypersonic" },
    { name: "Space Domain Awareness & Planetary Defence", icon: "camera" },
    { name: "Reduced-Order Modelling & Uncertainty", icon: "cube" },
    { name: "Flight Dynamics & Uncrewed Aircraft", icon: "send" },
    { name: "Experimental Aerodynamics & Flow Control", icon: "wind" },
  ],
};
