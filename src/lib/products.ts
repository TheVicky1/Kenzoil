export type Category = {
  slug: string;
  name: string;
  code: string;
  tagline: string;
  description: string;
  available: boolean;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type KeyBenefit = {
  title: string;
  description: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  badge?: string;
  grades?: string[];
  applications: string[];
  keyBenefits: KeyBenefit[];
  specs: ProductSpec[];
  image: string;
  featured?: boolean;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "automotive",
    name: "Automotive Lubricants",
    code: "01",
    tagline: "Commercial fleet, passenger drivetrain & extreme shear protection.",
    description:
      "Engineered to withstand heavy torque, stop-and-go thermal cycles, and severe combustion pressures across passenger vehicles, heavy-duty commercial fleets, and two-wheelers.",
    available: true,
  },
  {
    slug: "industrial",
    name: "Industrial Lubricants",
    code: "02",
    tagline: "Continuous plant uptime, hydraulic antiwear & thermal stability.",
    description:
      "Formulated for manufacturing machinery, heavy hydraulic power units, high-temperature heat transfer loops, and high-load industrial gearboxes.",
    available: true,
  },
  {
    slug: "textile",
    name: "Textile Lubricants",
    code: "03",
    tagline: "High-speed scourable lubrication for modern automated looms & spindles.",
    description:
      "Specialized non-staining, scourable formulations developed specifically to protect high-RPM spindle bearings and automated weaving mechanisms without yarn contamination.",
    available: true,
  },
  {
    slug: "metal-working",
    name: "Metal Working Oil",
    code: "04",
    tagline: "High-precision cutting, cooling & severe tool life extension.",
    description:
      "Advanced neat and soluble metal removal fluids engineered for CNC machining, broaching, tapping, and heavy-duty metal forming operations.",
    available: false,
  },
  {
    slug: "rubber-process",
    name: "Rubber Process Oil",
    code: "05",
    tagline: "Polymer processing aids, aromatic & paraffinic elastomer extenders.",
    description:
      "High-purity process oils designed as internal lubricants, secondary plasticizers, and processing aids for synthetic and natural rubber compounds.",
    available: false,
  },
  {
    slug: "transformer",
    name: "Transformer Oil",
    code: "06",
    tagline: "High dielectric breakdown strength & rapid heat dissipation.",
    description:
      "Ultra-refined naphthenic and paraffinic insulating oils with high dielectric strength and oxidation resistance for electrical transformers and switchgear.",
    available: false,
  },
  {
    slug: "white-oil",
    name: "White Oil",
    code: "07",
    tagline: "Ultra-pure mineral oils meeting technical & pharmacopoeia standards.",
    description:
      "Highly refined, odorless, tasteless, chemically inert mineral oils for specialized industrial, plastics, cosmetic, and food-grade packaging applications.",
    available: false,
  },
  {
    slug: "grease",
    name: "Grease",
    code: "08",
    tagline: "Lithium complex, molybdenum & high-temperature bearing greases.",
    description:
      "Heavy load and water-resistant structural greases formulated with extreme pressure additives for chassis, wheel bearings, and industrial heavy equipment.",
    available: false,
  },
];

export const products: Product[] = [
  // ==========================================
  // AUTOMOTIVE LUBRICANTS (Category 01)
  // ==========================================
  {
    slug: "super-multigrade-engine-oil",
    name: "Kenzoil Super Multigrade Engine Oil",
    category: "automotive",
    subtitle: "All-Season Dual-Fuel Hydrocarbon Shield",
    badge: "Flagship Multi-Grade",
    grades: ["20W-50", "20W-40", "15W-40"],
    applications: ["Gasoline & Diesel Engines", "Passenger Cars", "Light Commercial Vehicles"],
    featured: true,
    image: "/images/products/super-multigrade-oil.jpg",
    description:
      "Kenzoil Super MG Oils are blended from high quality base stocks and a balanced additive package containing shear stable VI improver, metallic detergent dispersant, and anti-oxidant. Formulated to meet the lubrication requirements of both gasoline and diesel engines, offering maximum driving comfort, power, and longer engine life. Red in colour and suitable for all seasons.",
    keyBenefits: [
      {
        title: "Shear-Stable VI Improver",
        description: "Maintains optimal boundary film thickness across freezing starts and high desert highway ambient temps.",
      },
      {
        title: "Dual-Fuel Compatibility",
        description: "Advanced metallic detergent dispersants eliminate ring sticking in both gasoline and diesel powertrains.",
      },
      {
        title: "Sludge & Deposit Control",
        description: "Prevents high-temperature varnish and low-temperature black sludge accumulation in oil galleys.",
      },
      {
        title: "All-Season Protection",
        description: "Distinctive red formulation engineered for effortless cold cranking and reduced oil consumption.",
      },
    ],
    specs: [
      { label: "Viscosity Index", value: "Min. 125 (ASTM D2270)" },
      { label: "Kinematic Viscosity @ 100°C", value: "18.5 - 20.5 cSt" },
      { label: "Flash Point (COC)", value: "220°C Min" },
      { label: "Pour Point", value: "-21°C Max" },
      { label: "Service Standards", value: "API SF/CD, IS:13656-2002" },
    ],
  },
  {
    slug: "motorcycle-engine-oil",
    name: "Motorcycle Engine Oil",
    category: "automotive",
    subtitle: "High-RPM Wet Clutch & Drivetrain Shield",
    badge: "4T High-RPM",
    grades: ["20W-40", "10W-30"],
    applications: ["4-Stroke 2 & 3 Wheelers", "High-Revving Commuters", "Modern Gasoline Bikes"],
    image: "/images/products/motorcycle-4t.jpg",
    description:
      "Kenzoil 4T is a high performance engine oil for 4-stroke 2/3 wheelers, blended from high quality viscosity index base oil stocks with additives to meet stated performance standards. Specially developed for new generation 4-stroke gasoline engines.",
    keyBenefits: [
      {
        title: "Anti-Clutch Slippage",
        description: "Engineered friction characteristics optimize wet clutch engagement, preventing torque fade and clutch burnout.",
      },
      {
        title: "Thermal Bore Defense",
        description: "Protects air-cooled cylinder heads operating under severe summer stop-and-go thermal stress.",
      },
      {
        title: "Piston Cleanliness",
        description: "High-dispersant chemistry suppresses ring zone carbon buildup, maximizing horsepower retention.",
      },
      {
        title: "Gearbox Gear-Pitting Resistance",
        description: "Integrated gear protection additives shield transmission cogs sharing the common engine sump.",
      },
    ],
    specs: [
      { label: "Viscosity Index", value: "Min. 120" },
      { label: "Kinematic Viscosity @ 100°C", value: "14.2 - 15.5 cSt" },
      { label: "Flash Point", value: "215°C Min" },
      { label: "Pour Point", value: "-24°C Max" },
      { label: "Performance Level", value: "JASO MA2 / API SL" },
    ],
  },
  {
    slug: "diesel-engine-oils",
    name: "Kenzoil Diesel Engine Oils",
    category: "automotive",
    subtitle: "Super High Performance Heavy Fleet Formulation",
    badge: "Heavy Haul Duty",
    grades: ["15W-40", "20W-50"],
    applications: ["Long-Haul Trucks", "Mining & Earthmoving", "Heavy Industrial Gensets"],
    featured: true,
    image: "/images/products/diesel-engine-oils.jpg",
    description:
      "Kenzoil Super 15W40/20W50 is a premium quality Super High Performance Diesel Engine Oil, engineered for modern, high performance diesel engines. Suitable for a wide range of heavy duty applications including trucks, mining, construction equipment, industrial and agricultural industries, and large power generation sets.",
    keyBenefits: [
      {
        title: "Severe Soot Handling",
        description: "Advanced dispersants suspend abrasive soot particles, preventing oil thickening and abrasive valve train wear.",
      },
      {
        title: "TBN Reserve & Acid Neutralization",
        description: "High total base number neutralizes harmful combustion acids from varying fuel sulfur contents.",
      },
      {
        title: "Bore Polishing Prevention",
        description: "Maintains optimal cylinder cross-hatch pattern for stable oil consumption and cylinder compression.",
      },
      {
        title: "Extended Drain Capability",
        description: "Resists oxidative breakdown across hundreds of continuous heavy-duty operating hours.",
      },
    ],
    specs: [
      { label: "Viscosity Index", value: "Min. 135" },
      { label: "TBN (Total Base Number)", value: "10.5 mg KOH/g" },
      { label: "Flash Point (COC)", value: "230°C Min" },
      { label: "Pour Point", value: "-27°C Max" },
      { label: "Industry Approvals", value: "API CH-4/CG-4/CF-4/SJ, ACEA E5" },
    ],
  },
  {
    slug: "premium-cf4-15w40",
    name: "Kenzoil Premium CF-4 15W40",
    category: "automotive",
    subtitle: "Commercial Multipurpose Turbocharged Diesel Oil",
    badge: "Fleet Standard",
    grades: ["15W-40"],
    applications: ["Turbocharged Buses & Trucks", "Agricultural Tractors", "Construction Equipment"],
    image: "/images/products/premium-cf4.jpg",
    description:
      "A premium quality, commercial multipurpose diesel engine oil. A highly advanced lubricant designed for demanding applications in naturally aspirated and turbo charged engines, suitable for both petrol and diesel engines in high output trucks, buses, and passenger cars, plus agricultural, commercial, industrial and construction equipment.",
    keyBenefits: [
      {
        title: "Turbocharger Bearing Defense",
        description: "Resists high-temperature coking on turbocharger shaft bearings under extreme exhaust gas temperatures.",
      },
      {
        title: "Universal Mixed Fleet Use",
        description: "Simplifies inventory by servicing both heavy commercial diesel vehicles and utility gasoline engines.",
      },
      {
        title: "Piston Crown Cleanliness",
        description: "Detergent chemistry prevents ring sticking and crown land carbon buildup in high-boost applications.",
      },
      {
        title: "Corrosion & Bearing Wear Shield",
        description: "Protects copper-lead connecting rod and main bearings against corrosive acid attack.",
      },
    ],
    specs: [
      { label: "Viscosity Grade", value: "SAE 15W-40" },
      { label: "Kinematic Viscosity @ 100°C", value: "14.5 cSt" },
      { label: "Flash Point", value: "225°C Min" },
      { label: "TBN", value: "9.0 mg KOH/g" },
      { label: "Performance Rating", value: "API CF-4 / SG" },
    ],
  },
  {
    slug: "transmission-fluids",
    name: "Transmission Fluids",
    category: "automotive",
    subtitle: "Automatic & Power-Steering Driveline Fluid",
    badge: "ATF Fluid A",
    grades: ["Transfluid Type A"],
    applications: ["Automatic Gearboxes", "Hydraulic Power Steering", "Industrial Torque Converters"],
    image: "/images/products/transfluid-a.jpg",
    description:
      "Kenzoil Transfluid A is formulated to meet automatic transmission fluid requirements, imparting anti-oxidation, anti-wear, dispersancy, defoaming, and the desired friction characteristics. Compatible with seal materials generally used in transmission systems; suitable for automatic and semi-automatic gearboxes, power-steering, and other ATF-A applications.",
    keyBenefits: [
      {
        title: "Smooth Shifting Dynamics",
        description: "Balanced coefficient of friction ensures crisp, shudder-free automatic clutch and band engagement.",
      },
      {
        title: "Elastomer & Seal Harmony",
        description: "Will not degrade, shrink, or harden transmission rubber and synthetic elastomers.",
      },
      {
        title: "Rapid Hydraulic Response",
        description: "Low-temperature fluidity ensures prompt power steering assist and instant gear shift transitions.",
      },
      {
        title: "Air Release & Anti-Foam",
        description: "Suppresses air entrainment to prevent cavitation in steering pumps and hydraulic valve bodies.",
      },
    ],
    specs: [
      { label: "Kinematic Viscosity @ 40°C", value: "36.0 cSt" },
      { label: "Viscosity Index", value: "Min. 160" },
      { label: "Flash Point", value: "190°C Min" },
      { label: "Pour Point", value: "-40°C Max" },
      { label: "Specification", value: "Type A Suffix A (TASA)" },
    ],
  },
  {
    slug: "premium-cng-engine-oil",
    name: "Kenzoil Premium CNG Engine Oil",
    category: "automotive",
    subtitle: "Dedicated Low-Ash Natural Gas Combustion Formulation",
    badge: "Dedicated CNG / LPG",
    grades: ["20W-50", "15W-40"],
    applications: ["CNG City Buses & Taxis", "Dual-Fuel Delivery Vans", "LPG Stationary Engines"],
    image: "/images/products/cng-engine-oil.jpg",
    description:
      "Specifically developed for all vehicles running on CNG. Provides excellent lubrication under all working conditions, leading to longer engine life and reduced maintenance cost, while protecting engine parts from overheating.",
    keyBenefits: [
      {
        title: "Low Sulfated Ash Control",
        description: "Optimized ash formulation prevents spark plug fouling and valve torching common in gas engines.",
      },
      {
        title: "High Thermal Combustion Shield",
        description: "Engineered specifically to withstand the significantly higher combustion chamber temperatures of dry CNG fuel.",
      },
      {
        title: "Valve Seat Recession Defense",
        description: "Protects exhaust valve faces and seats against premature recession in dry-burning conditions.",
      },
      {
        title: "Nitration & Oxidation Resistance",
        description: "Inhibits oil thickening caused by nitrogen oxides generated in stoichiometric gas combustion.",
      },
    ],
    specs: [
      { label: "Sulfated Ash Content", value: "0.5 - 0.8% wt (Low Ash)" },
      { label: "Viscosity Index", value: "Min. 125" },
      { label: "Flash Point", value: "228°C Min" },
      { label: "TBN", value: "7.0 mg KOH/g" },
      { label: "Standards", value: "API CF / SF (CNG Special)" },
    ],
  },
  {
    slug: "automotive-industrial-gear-oils",
    name: "Kenzoil Automotive & Industrial Gear Oils",
    category: "automotive",
    subtitle: "Severe Shock-Load Hypoid Extreme Pressure Fluid",
    badge: "Hypoid EP Shield",
    grades: ["EP 80W-90", "EP 85W-140", "EP 90", "EP 140"],
    applications: ["Automotive Differentials", "Hypoid Final Drives", "Industrial Enclosed Gearsets"],
    image: "/images/products/gear-oil-hypoid.jpg",
    description:
      "An extreme pressure hypoid gear oil blended from selected base stocks with a specific additive package to provide extreme pressure and anti-wear characteristics.",
    keyBenefits: [
      {
        title: "Sulfur-Phosphorus EP Chemistry",
        description: "Forms a sacrificial micro-layer under high contact pressures to prevent gear tooth scuffing and welding.",
      },
      {
        title: "Hypoid Sliding Tooth Defense",
        description: "Handles severe sliding friction inherent in offset hypoid bevel gears under maximum axle loads.",
      },
      {
        title: "Copper & Bronze Neutrality",
        description: "Advanced deactivated sulfur additives prevent staining and corrosive pitting of yellow metal synchronizers.",
      },
      {
        title: "Water Demulsibility",
        description: "Quickly sheds condensed water from axle sumps, preventing corrosion of heavy bearing rollers.",
      },
    ],
    specs: [
      { label: "Kinematic Viscosity @ 100°C", value: "14.5 - 28.0 cSt" },
      { label: "Timken OK Load", value: "Min. 60 lbs" },
      { label: "Flash Point", value: "210°C Min" },
      { label: "Pour Point", value: "-18°C Max" },
      { label: "API Standards", value: "API GL-4 / GL-5" },
    ],
  },
  {
    slug: "super-kool-oil",
    name: "Kenzoil Super Kool Oil",
    category: "automotive",
    subtitle: "Long-Life Heavy-Duty Engine Coolant & Corrosion Inhibitor",
    badge: "Radiator Thermal Control",
    grades: ["Ready-to-Use", "1:3 Concentrate"],
    applications: ["Automotive Radiators", "Commercial Truck Heat Exchangers", "Heavy Industrial Gensets"],
    image: "/images/products/super-kool-radiator.jpg",
    description:
      "A long life radiator coolant oil. Kenzoil Super Kool Oil is a high quality, heavy duty fully formulated engine coolant.",
    keyBenefits: [
      {
        title: "Multi-Metal Passivation",
        description: "Contains organic & inorganic inhibitors protecting aluminum, cast iron, copper, and solder joints.",
      },
      {
        title: "Cylinder Liner Cavitation Shield",
        description: "Prevents microscopic implosion pitting on wet diesel cylinder liners caused by high engine harmonics.",
      },
      {
        title: "Boiling Point Elevation",
        description: "Increases cooling threshold under heavy hill-climbing loads, preventing overheating boil-over.",
      },
      {
        title: "Scale & Slime Inhibition",
        description: "Hard-water stabilizing chemistry prevents chalky radiator core plugging and maintains maximum heat transfer.",
      },
    ],
    specs: [
      { label: "Freezing Point Protection", value: "Down to -18°C (diluted)" },
      { label: "Boiling Point (15 psi cap)", value: "Up to 128°C" },
      { label: "pH Range", value: "7.5 - 9.0" },
      { label: "Corrosion Test (ASTM D1384)", value: "Passes all metals" },
      { label: "Technology", value: "Fully Formulated Hybrid Organic" },
    ],
  },
  {
    slug: "brake-fluid-dot-4",
    name: "Kenzoil Brake Fluid DOT 4",
    category: "automotive",
    subtitle: "High-Boiling Hydraulic Brake & Clutch Fluid",
    badge: "DOT 4 Safety Reserve",
    grades: ["FMVSS 116 DOT 4"],
    applications: ["Disc & Drum Brake Systems", "Hydraulic Clutch Actuation", "ABS & ESP Electronic Systems"],
    image: "/images/products/brake-fluid-dot4.jpg",
    description:
      "A heavy duty hydraulic brake fluid that ensures long service life of the brake fluid and components of the brake mechanism, and effectively lubricates the moving parts of the brake system. Blended from glycol esters, polyglycols, and high performance additives.",
    keyBenefits: [
      {
        title: "High Wet Boiling Point Reserve",
        description: "Resists vapor lock under severe downhill braking, mountain descents, and emergency ABS cycling.",
      },
      {
        title: "Master & Slave Cylinder Lubricity",
        description: "Lubricates caliper pistons and master cylinder cups, preventing squeal and sticky pedal return.",
      },
      {
        title: "Elastomer Swell Control",
        description: "Maintains optimal seal swelling characteristics to prevent hydraulic fluid leaks and air ingress.",
      },
      {
        title: "Non-Corrosive Glycol Matrix",
        description: "Inhibits internal galvanic corrosion inside steel brake lines and aluminum ABS hydraulic blocks.",
      },
    ],
    specs: [
      { label: "Dry Boiling Point", value: "Min. 260°C" },
      { label: "Wet Boiling Point", value: "Min. 165°C" },
      { label: "Kinematic Viscosity @ -40°C", value: "Max. 1500 cSt" },
      { label: "pH Value", value: "7.0 - 11.5" },
      { label: "Certifications", value: "FMVSS 116 DOT 4 / SAE J1704" },
    ],
  },

  // ==========================================
  // INDUSTRIAL LUBRICANTS (Category 02)
  // ==========================================
  {
    slug: "hydraulic-oils",
    name: "Kenzoil Hydraulic Oils",
    category: "industrial",
    subtitle: "High-Viscosity Index Antiwear Hydraulic Fluid",
    badge: "AW Precision Standard",
    grades: ["AW 32", "AW 46", "AW 68", "AW 100"],
    applications: ["CNC Injection Molding", "Industrial Hydraulic Presses", "Mobile Earthmoving Hydraulics"],
    featured: true,
    image: "/images/products/hydraulic-oils.jpg",
    description:
      "Kenzoil Hydraulic AW oil range is a group of premium quality, transparent, antiwear hydraulic oils blended from high viscosity index base oils with selected antiwear and other additives, designed to operate across a wide range of working conditions from low to high load.",
    keyBenefits: [
      {
        title: "Zinc-Based AW Chemistry",
        description: "Formulates a durable tribofilm on high-pressure vane, piston, and gear pumps operating above 3,500 psi.",
      },
      {
        title: "Exceptional Filterability",
        description: "Ultra-clean base oil passes through 3-micron ultra-fine proportional servo filters without premature blinding.",
      },
      {
        title: "Rapid Water Separation",
        description: "Demulsifies moisture rapidly into the reservoir bottom, keeping hydraulic valves clear of emulsion sludge.",
      },
      {
        title: "Rapid Air Release",
        description: "Releases entrained micro-air bubbles in seconds, eliminating pump cavitation and erratic actuator response.",
      },
    ],
    specs: [
      { label: "Viscosity Index", value: "Min. 100" },
      { label: "ISO VG Grades", value: "32, 46, 68, 100" },
      { label: "FZG Gear Test", value: "Stage 11 Fail" },
      { label: "Flash Point (COC)", value: "210°C - 230°C" },
      { label: "Standards", value: "DIN 51524 Part 2 (HLP), IS:10522" },
    ],
  },
  {
    slug: "industrial-gear-oils",
    name: "Kenzoil Industrial Gear Oils",
    category: "industrial",
    subtitle: "Heavy-Load Extreme Pressure Enclosed Gear Lubricant",
    badge: "EP Industrial Power",
    grades: ["EP 150", "EP 220", "EP 320", "EP 460"],
    applications: ["Cement Kiln Drives", "Steel Rolling Mills", "Mine Conveyor Gearboxes"],
    featured: true,
    image: "/images/products/industrial-gear-oils.jpg",
    description:
      "Premium quality industrial gear lubricants produced with high quality base oils blended with EP, antioxidant, anti-corrosion, and anti-wear additives, offering high load carrying capacity and anti-friction performance in industrial gears and other applications.",
    keyBenefits: [
      {
        title: "Micropitting Resistance",
        description: "Protects case-hardened spur, helical, and planetary gear teeth against surface fatigue and grey staining.",
      },
      {
        title: "High Timken EP Carrying Capacity",
        description: "Endures sudden shock-loading when heavy conveyor or mill drives experience sudden torque spikes.",
      },
      {
        title: "Thermal & Oxidation Endurance",
        description: "Withstands oil sump temperatures up to 100°C without varnish precipitation or viscosity drift.",
      },
      {
        title: "Seal Compatibility",
        description: "Fully compatible with nitrile, fluoroelastomer, and polyacrylate seals, avoiding plant oil leakage.",
      },
    ],
    specs: [
      { label: "Viscosity Index", value: "Min. 95" },
      { label: "Four Ball Weld Load", value: "Min. 250 kgf" },
      { label: "Copper Strip Corrosion", value: "1a (ASTM D130)" },
      { label: "Flash Point", value: "220°C - 240°C" },
      { label: "Standards", value: "AGMA 9005-E02, DIN 51517 Part 3 (CLP)" },
    ],
  },
  {
    slug: "refrigeration-oil",
    name: "Kenzoil Refrigeration Oil",
    category: "industrial",
    subtitle: "Ultra-Low Pour Point Compressor Lubricant",
    badge: "Low-Temp Cryogenic",
    grades: ["ISO 32", "ISO 46", "ISO 68"],
    applications: ["Ammonia & Freon Compressors", "Industrial Cold Storage Plants", "Refrigerated Chillers"],
    image: "/images/products/refrigeration-compressor.jpg",
    description:
      "A premium quality oil range blended from high viscosity index base oils with selected antiwear and other additives, designed for a wide range of working conditions and recommended for a wide range of refrigeration compressors using all conventional refrigerants.",
    keyBenefits: [
      {
        title: "Ultra-Low Floc Point",
        description: "Prevents waxy wax crystal precipitation in evaporator expansion valves and heat-exchange coils.",
      },
      {
        title: "Chemical Refrigerant Stability",
        description: "Inert molecular structure does not react with halogenated refrigerants or ammonia under discharge heat.",
      },
      {
        title: "Low Carbon Forming Tendency",
        description: "Keeps compressor discharge reed valves free of carbon flakes and valve seat leakage.",
      },
      {
        title: "Extreme Dewatering",
        description: "Processed under high vacuum to maintain dielectric strength and eliminate free moisture in closed chillers.",
      },
    ],
    specs: [
      { label: "Pour Point", value: "-36°C to -42°C" },
      { label: "Floc Point", value: "Below -30°C" },
      { label: "Dielectric Strength", value: "Min. 30 kV" },
      { label: "Acid Number", value: "Max 0.05 mg KOH/g" },
      { label: "Compatibility", value: "R-717 (Ammonia), R-22, R-134a" },
    ],
  },
  {
    slug: "thermic-oil",
    name: "Kenzoil Thermic Oil",
    category: "industrial",
    subtitle: "High-Temperature Liquid-Phase Heat Transfer Fluid",
    badge: "300°C Thermal Transfer",
    grades: ["Thermic 300", "Thermic 320"],
    applications: ["Chemical Reactor Jackets", "Plywood & Laminate Presses", "Textile Stenter Machines"],
    image: "/images/products/thermic-boiler-tubes.jpg",
    description:
      "Specially developed for use as a heat transfer fluid in industrial applications, possessing high viscosity index, excellent thermal and oxidation stability, and low volatility and vapour pressure.",
    keyBenefits: [
      {
        title: "High Thermal Cracking Resistance",
        description: "Resists molecular decomposition and light-end generation at film temperatures up to 320°C.",
      },
      {
        title: "Low Vapor Pressure",
        description: "Minimizes system pump cavitation and high vapor pressures in unpressurized expansion tanks.",
      },
      {
        title: "High Specific Heat & Conductivity",
        description: "Delivers maximum Btu/hour heat transfer efficiency, lowering plant boiler fuel consumption.",
      },
      {
        title: "Non-Corrosive Steel Protection",
        description: "Completely non-corrosive to carbon steel and stainless steel heater pipes and pump impellers.",
      },
    ],
    specs: [
      { label: "Max Bulk Temp", value: "300°C" },
      { label: "Max Film Temp", value: "320°C" },
      { label: "Auto-Ignition Temp", value: "> 350°C" },
      { label: "Kinematic Viscosity @ 40°C", value: "28 - 32 cSt" },
      { label: "Flash Point (COC)", value: "Min. 215°C" },
    ],
  },
  {
    slug: "vacuum-oil",
    name: "Kenzoil Vacuum Oil",
    category: "industrial",
    subtitle: "Ultra-Low Vapor Pressure Rotary Vane Fluid",
    badge: "Deep Vacuum Seal",
    grades: ["Vac 68", "Vac 100"],
    applications: ["Rotary Vane Vacuum Pumps", "Transformer Oil Dehydration Units", "Vacuum Packaging Lines"],
    image: "/images/products/vacuum-oil.jpg",
    description:
      "Kenz Vacuum Oil has low vapour pressure and good thermal stability.",
    keyBenefits: [
      {
        title: "Fractionated Low Vapor Pressure",
        description: "Distilled to achieve deep ultimate vacuum levels down to 1x10^-3 mbar without fluid boil-off.",
      },
      {
        title: "Vane & Cylinder Sealing",
        description: "Optimum viscosity creates an airtight dynamic seal between sliding rotor vanes and stator walls.",
      },
      {
        title: "Thermal Oxidation Resistance",
        description: "Prevents sticky polymer gumming when pulling corrosive or high-temperature industrial gases.",
      },
      {
        title: "Condensate Separation",
        description: "Permits clean drainage of condensed atmospheric vapor during gas ballast operation cycles.",
      },
    ],
    specs: [
      { label: "Kinematic Viscosity @ 40°C", value: "68.0 - 100.0 cSt" },
      { label: "Vapour Pressure @ 20°C", value: "< 1 x 10^-5 Torr" },
      { label: "Flash Point", value: "Min. 235°C" },
      { label: "Pour Point", value: "-15°C Max" },
      { label: "Ultimate Pressure", value: "1 x 10^-3 mbar" },
    ],
  },

  // ==========================================
  // TEXTILE LUBRICANTS (Category 03)
  // ==========================================
  {
    slug: "looms-oil",
    name: "Kenzoil Looms Oil",
    category: "textile",
    subtitle: "High-Speed Antiwear & Scourable Textile Weaving Oil",
    badge: "Non-Staining Scourable",
    grades: ["Looms 100", "Looms 150"],
    applications: ["High-Speed Rapier Looms", "Air Jet & Water Jet Looms", "Circular Knitting Machines"],
    image: "/images/products/looms-textile.jpg",
    description:
      "A group of premium quality, antiwear looms oils blended from high viscosity index base oils with selected antiwear and other additives, designed to operate across a wide range of working conditions from low to high load.",
    keyBenefits: [
      {
        title: "Self-Emulsifying Scourability",
        description: "Easily washes out of raw grey fabric during standard scouring baths with zero oily residue stains.",
      },
      {
        title: "Non-Drip High Cling",
        description: "Formulated with specialized tackifiers that adhere to reciprocating slides without oil mist fogging.",
      },
      {
        title: "Needle & Cam Wear Defense",
        description: "Reduces frictional heat on precision cam tracks, prolonging guide and reed replacement intervals.",
      },
      {
        title: "Anti-Oxidation Non-Yellowing",
        description: "Resists resinous gum formation under continuous lint-heavy mill ambient environments.",
      },
    ],
    specs: [
      { label: "Viscosity Index", value: "Min. 95" },
      { label: "Scourability Rating", value: "Excellent (Passes AATCC)" },
      { label: "Flash Point", value: "Min. 210°C" },
      { label: "Rust Test (ASTM D665)", value: "Passes 24 hrs" },
      { label: "Corrosion Protection", value: "Zero copper / brass staining" },
    ],
  },
  {
    slug: "spindle-oil",
    name: "Kenzoil Spindle Oil",
    category: "textile",
    subtitle: "Ultra-High RPM Ring Spindle & Bolster Bearing Fluid",
    badge: "25,000 RPM Precision",
    grades: ["Spin Oil 12", "Spin Oil 22"],
    applications: ["Ring Spinning Frames", "Twisting & Doubling Machines", "Precision Machine Tool Spindles"],
    image: "/images/products/spindle-oil.jpg",
    description:
      "Kenzoil Spin Oil range is a premium quality, transparent, antiwear spindle oil blended from high viscosity index base oils with selected antiwear and other additives, for use on ultramodern textile machines.",
    keyBenefits: [
      {
        title: "Low Hydrodynamic Drag",
        description: "Minimizes internal fluid friction at 25,000 RPM, lowering textile mill electric power consumption.",
      },
      {
        title: "Bolster Bearing Temperature Drop",
        description: "Rapidly dissipates frictional heat away from delicate needle roller and pivot spindle bearings.",
      },
      {
        title: "Water-Clear Purity",
        description: "Transparent, highly refined mineral base prevents yarn staining in the event of accidental spray.",
      },
      {
        title: "Oxidation & Sludge Resistance",
        description: "Zero deposit build-up in spindle bolsters, preventing vibration chatter and yarn breakage.",
      },
    ],
    specs: [
      { label: "Kinematic Viscosity @ 40°C", value: "11.5 - 22.0 cSt" },
      { label: "Viscosity Index", value: "Min. 95" },
      { label: "Pour Point", value: "-12°C Max" },
      { label: "Flash Point", value: "Min. 165°C" },
      { label: "Color", value: "Water White (Max 0.5 ASTM)" },
    ],
  },
];

export function productsByCategory(categorySlug: string): Product[] {
  if (!categorySlug || categorySlug === "all") return products;
  return products.filter((product) => product.category === categorySlug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
