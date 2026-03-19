export type ModuleCategory = "core" | "advanced" | "wealth" | "sales" | "strategy";

export interface TableRow {
  cells: string[];
}

export interface ContentBlock {
  type: "text" | "heading" | "list" | "table" | "formula" | "tip" | "warning" | "insight" | "card";
  title?: string;
  content?: string;
  items?: string[];
  headers?: string[];
  rows?: TableRow[];
}

export interface Module {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: ModuleCategory;
  blocks: ContentBlock[];
}

export const modules: Module[] = [
  {
    id: "car-hacking",
    number: "01",
    title: "Car Hacking Explained",
    subtitle: "The fundamental concept behind the entire system",
    category: "core",
    blocks: [
      {
        type: "card",
        title: "What is Car Hacking?",
        content: "Car hacking is a strategy for owning luxury and exotic cars at minimal or zero net cost. It exploits the unique depreciation curves of exotic cars to buy at the right point, enjoy the vehicle, and sell without loss. It is NOT flipping cars, NOT renting on Turo, and does NOT require a dealer's license."
      },
      {
        type: "heading",
        content: "The 3 Traditional Options (All Lose Money)"
      },
      {
        type: "list",
        items: [
          "Buy New: Lose 30%+ the moment you drive off the lot. A $250k Huracan can be worth $170k in 12 months.",
          "Lease: Essentially renting — you pay for depreciation + interest + fees and never build equity.",
          "Buy Used (conventional): Still eat thousands in depreciation because you bought at the wrong point on the curve."
        ]
      },
      {
        type: "heading",
        content: "The 4th Option: Car Hacking"
      },
      {
        type: "text",
        content: "Instead of paying for depreciation, you target cars that have already taken their biggest drop in value. You buy at the floor of the depreciation curve, drive the car for 12-24 months, and sell at a similar or higher price."
      },
      {
        type: "table",
        title: "True Cost: Camry vs. Huracan",
        headers: ["Metric", "Toyota Camry ($37k new)", "Lambo Huracan ($210k hacked)"],
        rows: [
          { cells: ["Depreciation/mo", "~$500", "~$0 (at curve floor)"] },
          { cells: ["Interest/mo", "~$300", "~$500"] },
          { cells: ["Insurance/mo", "~$200", "~$200 (agreed value)"] },
          { cells: ["Tax/Maintenance", "~$239", "~$295"] },
          { cells: ["TRUE MONTHLY COST", "$1,239", "$995"] }
        ]
      },
      {
        type: "insight",
        content: "Monthly payment is NOT the same as total cost of ownership. The Camry has a lower payment but costs MORE because it depreciates to near-zero."
      },
      {
        type: "table",
        title: "Flipping vs. Hacking",
        headers: ["Aspect", "Flipping", "Hacking"],
        rows: [
          { cells: ["Goal", "Buy low, sell high, fast", "Buy right, enjoy, sell same price"] },
          { cells: ["Holding Period", "Days to weeks", "12-24 months"] },
          { cells: ["You Drive It?", "Rarely", "Yes — that's the point"] },
          { cells: ["Capital Needed", "High (cash buys)", "Lower (leverage via financing)"] },
          { cells: ["License Required?", "Often", "No"] }
        ]
      }
    ]
  },
  {
    id: "depreciation",
    number: "02",
    title: "How Exotic Cars Depreciate",
    subtitle: "Understanding the unique curves that make car hacking possible",
    category: "core",
    blocks: [
      {
        type: "text",
        content: "A Toyota Camry depreciates linearly from MSRP to near-zero over 15-20 years. An exotic car follows a J-curve — drops sharply in the first few years, hits a floor, stays flat, and then begins appreciating."
      },
      {
        type: "heading",
        content: "Factor 1: Mileage Tables"
      },
      {
        type: "text",
        content: "Unlike normal cars (12-15k/year allowance), exotic cars have timeless mileage brackets regardless of age:"
      },
      {
        type: "table",
        headers: ["Mileage Range", "Market Perception", "Impact"],
        rows: [
          { cells: ["0 - 2,000 mi", "Pristine, like new", "Premium price"] },
          { cells: ["2,000 - 5,000", "Lightly driven", "Small premium"] },
          { cells: ["5,000 - 10,000", "Enjoyed, not daily driven", "Break-even zone"] },
          { cells: ["10,000 - 15,000", "Driven, enjoyed", "Opportunity zone"] },
          { cells: ["15,000 - 20,000", "High miles for exotic", "Significant discount"] },
          { cells: ["20,000 - 30,000", "Danger zone", "Major discount, risk"] },
          { cells: ["30,000+", "Extremely high", "Avoid completely"] }
        ]
      },
      {
        type: "tip",
        content: "The key to zero mileage depreciation: buy and sell within the SAME bracket. Buy a Porsche 911 Turbo at 10,000 mi, sell before 15,000 — the market perception hasn't changed."
      },
      {
        type: "heading",
        content: "Factor 2: Marketing vs. Product"
      },
      {
        type: "text",
        content: "When a car's price is inflated by marketing rather than engineering, it depreciates harder. The Lamborghini Huracan vs. Audi R8 V10 Plus share the same engine and transmission, but the Huracan costs $100k more — that's pure brand marketing. Result: Huracan depreciates $100k+ in the first few years. Meanwhile, the McLaren 570S (genuinely new platform, lower margin) depreciates much slower."
      },
      {
        type: "formula",
        content: "HIGH marketing margin = HIGH depreciation = OPPORTUNITY to buy cheap later\nLOW marketing margin = SLOW depreciation = LOWER risk but less discount"
      },
      {
        type: "heading",
        content: "Factor 3: Warranty Status"
      },
      {
        type: "text",
        content: "The buyer pool for an exotic drops ~60% once it's out of warranty. This creates a massive price drop — but modern exotics share parts across brands (Brembo brakes, Bosch electronics), making out-of-warranty ownership much less costly than people think."
      },
      {
        type: "heading",
        content: "Factor 4: Supply & Demand"
      },
      {
        type: "text",
        content: "Limited production + high demand = slow depreciation. Mass production + dealer incentives = fast depreciation. Always check production numbers and current dealer inventory levels."
      },
      {
        type: "heading",
        content: "Cars That Hold Value Best"
      },
      {
        type: "list",
        items: [
          "Porsche 911 (all generations) — iconic, massive enthusiast community, manuals appreciate",
          "Ferrari 458 Speciale / 488 Pista — limited production, track heritage",
          "Mercedes G63 AMG (G-Wagon) — utilitarian + luxury + status, massive demand",
          "Lamborghini Huracan Performante — track-focused, limited, desirable specs",
          "McLaren 720S — modern classic, strong performance credentials",
          "Rolls-Royce Cullinan — ultimate luxury SUV, consistent demand"
        ]
      }
    ]
  },
  {
    id: "bcv",
    number: "03",
    title: "Bottom Cash Value Formula",
    subtitle: "The proprietary pricing method — the heart of the system",
    category: "core",
    blocks: [
      {
        type: "card",
        title: "What is Bottom Cash Value?",
        content: "BCV is the estimated lowest realistic price a seller would accept in a private transaction. It's your maximum buy price. Every purchase should be at or below BCV to ensure zero or positive return on exit."
      },
      {
        type: "formula",
        title: "How to Calculate BCV",
        content: "STEP 1: Find 5-10 comparable SOLD listings (not active)\n        Sources: Bring a Trailer, Cars & Bids, eBay completed\n\nSTEP 2: Adjust for differences\n        - Mileage: +/- per bracket difference\n        - Color/Specs: Desirable = +5-10%\n        - Condition: Service docs = +, unknown = -\n\nSTEP 3: Average adjusted SOLD price = RETAIL value\n\nSTEP 4: Discount 15-20% = WHOLESALE/CASH value = BCV\n\nSTEP 5: Your max offer = BCV + 10% maximum"
      },
      {
        type: "warning",
        content: "Do NOT rely only on auction house results (Manheim, Adesa) for exotics. Auction prices don't account for spec differences — a base 911 and fully loaded one sell at similar auction prices but differ by $20-40k retail."
      },
      {
        type: "heading",
        content: "4 Methods to Predict Future Prices"
      },
      {
        type: "text",
        content: "Method 1 — Prior Model Years: Look at the same model 2 years earlier with +10k miles. Example: 2015 BMW M5 (30k mi) = ~$50k. 2013 M5 (40k mi) = ~$40k. Risk = $10k/2yrs = $416/mo retail. Buy at BCV and it drops to ~$200/mo for a $100k car."
      },
      {
        type: "text",
        content: "Method 2 — Prior Generations: The current generation never goes below the previous one. Porsche 911 C4S: 996=$35k, 997=$50k, 991=$75k, 992=$140k new. The 992 will settle ~$75-90k, never below the 991."
      },
      {
        type: "text",
        content: "Method 3 — Similar Cars from Other Brands: Compare to competitors. Aston Martin Rapide depreciation was predictable by studying the Maserati Quattroporte's 4-year-older curve."
      },
      {
        type: "text",
        content: "Method 4 — Lease Residuals: Residual value = MSRP - (payment x term). A $250k Huracan leasing at $2,500/mo x 36mo = Lambo expects it to be worth ~$140k in 3 years."
      },
      {
        type: "table",
        title: "Price Research Sources",
        headers: ["Source", "Data Type", "Reliability"],
        rows: [
          { cells: ["Bring a Trailer", "Completed auctions", "Excellent"] },
          { cells: ["Cars & Bids", "Completed auctions", "Excellent"] },
          { cells: ["PCarMarket", "Porsche-focused auctions", "Excellent"] },
          { cells: ["eBay Motors (completed)", "Sold prices", "Good"] },
          { cells: ["AutoTrader/Cars.com", "Asking prices (not sold)", "Useful as ceiling"] },
          { cells: ["Kelly Blue Book", "Estimated values", "Not accurate for exotics"] }
        ]
      }
    ]
  },
  {
    id: "dealers",
    number: "04",
    title: "How Dealers Work",
    subtitle: "Understanding dealer economics gives you negotiation power",
    category: "core",
    blocks: [
      {
        type: "heading",
        content: "How Dealers Acquire Cars"
      },
      {
        type: "list",
        items: [
          "Auction: Most common. Cars from other dealers that didn't sell. Acquired at wholesale — cheapest method.",
          "Trade-ins: Bought from customers near auction price. Maximum spread between trade-in and retail.",
          "Consignment: Dealer sells for the owner, takes commission. Common for high-end exotics."
        ]
      },
      {
        type: "heading",
        content: "Dealer Profit Structure"
      },
      {
        type: "text",
        content: "Front-End Gross: Difference between acquisition and sale price. On exotics: $5,000 to $30,000+. Back-End (F&I): Loan origination kickbacks (1-2%), extended warranties, GAP, paint protection = $2,000-$10,000 in hidden profit. Holdback: Hidden manufacturer rebate (2-3% of MSRP) — dealers profit even selling at 'invoice.' Floor Plan: Dealers pay $15-50/day per car in inventory interest."
      },
      {
        type: "table",
        title: "The 30/60/90 Day Rule",
        headers: ["Days on Lot", "Dealer Mindset", "Your Leverage"],
        rows: [
          { cells: ["0-30 days", "Confident, firm on price", "Low"] },
          { cells: ["30-60 days", "Getting nervous", "Medium"] },
          { cells: ["60-90 days", "Actively trying to move it", "High"] },
          { cells: ["90+ days", "Desperate, losing money daily", "Maximum"] }
        ]
      },
      {
        type: "tip",
        content: "Also leverage: end of month (sales quotas), end of quarter (manufacturer bonuses), and end of year (tax implications for dealer inventory)."
      }
    ]
  },
  {
    id: "negotiation",
    number: "05",
    title: "Negotiation Strategies",
    subtitle: "How to make offers that don't get rejected",
    category: "core",
    blocks: [
      {
        type: "heading",
        content: "The 4 Rules"
      },
      {
        type: "list",
        items: [
          "Rule 1 — Know Your Number: Offer based on BCV data, never emotion. Set a hard max, don't exceed it.",
          "Rule 2 — Get Pre-Approved: Walk in with financing secured. Signals serious buyer who can close immediately.",
          "Rule 3 — Always PPI as Condition: Every offer contingent on clean Pre-Purchase Inspection. No exceptions.",
          "Rule 4 — Use 30/60/90 Rule: Time offers for when dealers are most motivated."
        ]
      },
      {
        type: "table",
        title: "Do's and Don'ts",
        headers: ["DO", "DON'T"],
        rows: [
          { cells: ["Test drive the car first", "Talk numbers during the test drive"] },
          { cells: ["Be polite and professional", "Appear too knowledgeable"] },
          { cells: ["Check online prices before visiting", "Throw random lowball numbers"] },
          { cells: ["Let the dealer make first offer", "Negotiate monthly payment — negotiate PRICE"] },
          { cells: ["Make intent to buy TODAY clear", "Reveal your whole financial situation"] }
        ]
      },
      {
        type: "formula",
        title: "The Negotiation Flow",
        content: "1. Research: Know BCV, comparables, days on lot\n2. Test Drive: Assess condition, build rapport\n3. Let dealer present THEIR number first\n4. Counter with your researched number (BCV + 0-10%)\n5. If dealer has $7k margin at $45k, floor is ~$38k\n6. Target: $38,000 - $42,000\n7. Longer on lot = closer to bottom\n8. Always: 'Subject to clean PPI'\n9. No deal? Walk away. Call back in 2 weeks."
      }
    ]
  },
  {
    id: "financing",
    number: "06",
    title: "Financing & Lending",
    subtitle: "How to use the bank's money to own your dream car",
    category: "core",
    blocks: [
      {
        type: "text",
        content: "Over 90% of exotic car owners finance — not because they can't pay cash, but because cash is king. Your $150k can earn 4-5% in the bank while you borrow at 5-7% for a car that doesn't depreciate. The effective cost is only the rate spread."
      },
      {
        type: "heading",
        content: "Qualifying Requirements"
      },
      {
        type: "list",
        items: [
          "Credit score: 750+ ideal, 650+ minimum",
          "Vehicle credit history: Lenders want prior auto loan history. Don't expect >150% of last car loan.",
          "Down payment: 20% ideal, $0 possible with strong credit",
          "Income: Car price should not exceed annual gross income",
          "Loan terms: 48-84mo typical, up to 144mo from specialty lenders"
        ]
      },
      {
        type: "table",
        title: "Where to Get Exotic Car Loans",
        headers: ["Lender Type", "Pros", "Cons"],
        rows: [
          { cells: ["Credit Unions", "Best rates (2-4%), flexible on older cars", "May have loan limits, slower"] },
          { cells: ["Specialty (LightStream, Woodside, Premier, JJ Best)", "Understand exotics, long terms (120-144mo)", "Higher rates (5-9%)"] },
          { cells: ["Banks (Chase, BofA)", "Competitive with relationship", "Won't finance cars >10yr old"] },
          { cells: ["Dealer Financing", "Convenient, may discount car", "Rates 1%+ higher (markup)"] },
          { cells: ["Manufacturer Captive", "Low promo rates on new/CPO", "Only newer models of that brand"] }
        ]
      },
      {
        type: "formula",
        title: "The Finance Ladder",
        content: "Step 1: $20-30k loan (credit union) → 12+ months perfect payments\nStep 2: $40-60k loan → established history\nStep 3: $80-120k exotic loan → multiple lenders compete\nStep 4: $150-300k+ → established, best rates\n\nTimeline: 2-4 years from $0 to $200k+ borrowing capacity"
      }
    ]
  },
  {
    id: "insurance",
    number: "07",
    title: "Exotic Car Insurance",
    subtitle: "Full coverage for as little as $100/month",
    category: "core",
    blocks: [
      {
        type: "table",
        title: "Insurance Policy Types",
        headers: ["Type", "How It Works", "Verdict"],
        rows: [
          { cells: ["Actual Cash Value (ACV)", "Insurer pays 'market value' at time of loss", "AVOID for exotics"] },
          { cells: ["Stated Value", "You state value, insurer pays LOWER of stated or market", "Still risky"] },
          { cells: ["Agreed Value", "You and insurer agree on fixed value upfront", "BEST for exotics"] }
        ]
      },
      {
        type: "heading",
        content: "Specialty Providers"
      },
      {
        type: "list",
        items: [
          "Hagerty: Largest collector vehicle insurer. Agreed value. 40-60% less than standard.",
          "Grundy: Since 1947. No mileage restrictions on many policies.",
          "American Collectors Insurance: Flexible usage policies.",
          "State Farm Classic: Surprisingly competitive with multi-policy discounts."
        ]
      },
      {
        type: "heading",
        content: "How to Get $100/Month Coverage"
      },
      {
        type: "list",
        items: [
          "Use a specialty provider — NOT your regular insurer",
          "Bundle with regular auto insurance for multi-policy discount",
          "Clean driving record matters more than car value",
          "Higher deductible ($1,000-$2,500) = lower premium",
          "GPS tracker + enclosed garage = additional discounts"
        ]
      }
    ]
  },
  {
    id: "taxes",
    number: "08",
    title: "Tax Strategies",
    subtitle: "Legal ways to reduce taxes on exotic car purchases",
    category: "advanced",
    blocks: [
      {
        type: "heading",
        content: "Section 179 Tax Deduction"
      },
      {
        type: "text",
        content: "Allows businesses to deduct the full purchase price of qualifying vehicles in the year of purchase. Vehicle GVWR must exceed 6,000 lbs, used >50% for business. Heavy SUV cap (2026): up to $32,000."
      },
      {
        type: "table",
        title: "Qualifying Vehicles Over 6,000 lbs",
        headers: ["Vehicle", "GVWR", "Approx MSRP"],
        rows: [
          { cells: ["Mercedes G63 AMG", "7,056 lbs", "$180,000+"] },
          { cells: ["Cadillac Escalade", "7,500 lbs", "$80,000+"] },
          { cells: ["BMW X5/X7", "6,063-7,143 lbs", "$65,000+"] },
          { cells: ["Range Rover", "6,527 lbs", "$100,000+"] },
          { cells: ["Porsche Cayenne Turbo", "6,008 lbs", "$100,000+"] },
          { cells: ["Bentley Bentayga", "6,834 lbs", "$200,000+"] },
          { cells: ["Lamborghini Urus", "6,065 lbs", "$230,000+"] }
        ]
      },
      {
        type: "heading",
        content: "Other Tax Strategies"
      },
      {
        type: "list",
        items: [
          "Trade-In Tax Credit: Only pay sales tax on the price DIFFERENCE when trading in.",
          "Business Use Deduction: Deduct business-use % of all costs (depreciation, insurance, maintenance).",
          "Lease Write-Offs: Lease under business = payments are deductible business expense.",
          "LLC Structure: Liability protection, tax flexibility, easier resale documentation."
        ]
      },
      {
        type: "warning",
        content: "This is educational information, NOT tax advice. Always consult a qualified CPA or tax attorney before implementing any tax strategy."
      }
    ]
  },
  {
    id: "montana",
    number: "09",
    title: "Montana LLC Registration",
    subtitle: "The controversial tax strategy and its current legal status",
    category: "advanced",
    blocks: [
      {
        type: "text",
        content: "Montana has no sales tax. By forming an LLC in Montana and registering a vehicle through it, buyers in high-tax states can potentially avoid 6-10% sales tax. On a $200k car, that's $12,000-$20,000 in savings."
      },
      {
        type: "heading",
        content: "How It Works"
      },
      {
        type: "list",
        items: [
          "Form an LLC in Montana (through a registered agent, ~$1,000)",
          "Title the vehicle in the LLC's name",
          "Register the vehicle in Montana (no sales tax)",
          "The LLC 'owns' the car; you are the member",
          "Car gets Montana plates"
        ]
      },
      {
        type: "warning",
        content: "MAJOR WARNING — Active Crackdowns (2025-2026): California charged 14 individuals for using Montana LLCs to avoid $1.8M in sales tax. Multiple states now monitor Montana-plated exotics through plate readers and social media. If you live in a state with sales tax and primarily drive the car there, this is considered tax EVASION, not avoidance."
      },
      {
        type: "table",
        title: "Legal vs. Illegal",
        headers: ["Potentially Legal", "Likely Illegal"],
        rows: [
          { cells: ["Genuine business presence in Montana", "Live in CA/NY, LLC only for the car"] },
          { cells: ["Car is stored in Montana", "Car is garaged at your home in another state"] },
          { cells: ["Collector with cars in multiple states", "It's your daily driver in a sales-tax state"] },
          { cells: ["LLC has real business substance", "LLC exists solely to hold car title"] }
        ]
      }
    ]
  },
  {
    id: "ppi",
    number: "10",
    title: "Pre-Purchase Inspection",
    subtitle: "The $300 investment that can save $30,000",
    category: "core",
    blocks: [
      {
        type: "text",
        content: "EVERY exotic purchase must be conditional on a clean PPI. No exceptions — not for CPO, not for 1,500 mile cars. If a dealer refuses PPI, run from that deal."
      },
      {
        type: "heading",
        content: "What PPI Covers"
      },
      {
        type: "list",
        items: [
          "Frame & Structure: Accident damage, previous repairs, panel alignment",
          "Paint Meter Reading: Factory = 4-6 mils. Higher = repainted.",
          "Engine: Compression test, oil analysis, leak check",
          "Transmission: Shift quality, clutch wear, fluid condition",
          "Suspension: Bushings, shocks, ball joints, ride height",
          "Brakes: Pad thickness, rotor condition, caliper function",
          "Electronics: All systems test, error codes, module health",
          "History: Cross-reference Carfax with physical evidence"
        ]
      },
      {
        type: "tip",
        content: "PPI findings are negotiation tools. $3,000 in needed maintenance = negotiate price down by that amount or ask seller to complete work before closing. Cost: $150-$300 at an independent specialist."
      }
    ]
  },
  {
    id: "maintenance",
    number: "11",
    title: "Repairs & Maintenance",
    subtitle: "80% off dealer pricing with independent specialists",
    category: "advanced",
    blocks: [
      {
        type: "table",
        title: "Dealer vs. Independent Shop",
        headers: ["Service", "Dealer Price", "Independent Price"],
        rows: [
          { cells: ["Labor rate", "$200-$400/hr", "$100-$200/hr"] },
          { cells: ["Oil change (Lambo)", "$400-$800", "$150-$250"] },
          { cells: ["Brake job (Porsche)", "$3,000-$6,000", "$1,200-$2,500"] },
          { cells: ["Major service (Ferrari)", "$5,000-$15,000", "$2,000-$6,000"] }
        ]
      },
      {
        type: "heading",
        content: "Parts Cross-Compatibility"
      },
      {
        type: "list",
        items: [
          "Brembo brakes: Same parts on Lamborghini, Ferrari, Dodge Viper — different part numbers, identical parts",
          "Bosch electronics: Shared across Porsche, Audi, VW, Lamborghini",
          "ZF transmissions: Used in BMW, Aston Martin, Rolls-Royce, Bentley",
          "Tires: Same construction, exotic 'approved' sticker adds 20-30% to price"
        ]
      },
      {
        type: "heading",
        content: "Where to Source Parts"
      },
      {
        type: "list",
        items: [
          "FCP Euro: European parts, lifetime warranty on everything (including fluids!)",
          "ECS Tuning: BMW, Audi, Porsche, VW parts at significant discounts",
          "Pelican Parts: Porsche specialist, extensive catalog",
          "Scuderia Car Parts: Ferrari/Maserati specialist",
          "Breakers/Salvage: For ECUs, seats, body panels — 70-90% off new"
        ]
      }
    ]
  },
  {
    id: "selling",
    number: "12",
    title: "Selling Your Car",
    subtitle: "Maximize exit price and minimize time on market",
    category: "advanced",
    blocks: [
      {
        type: "heading",
        content: "When to Sell"
      },
      {
        type: "list",
        items: [
          "Before crossing the next mileage bracket",
          "Spring/Summer: Sports cars sell best March-August",
          "Before warranty expires (buyer pool drops 60%)",
          "When market is strong — watch BaT and Cars & Bids trends"
        ]
      },
      {
        type: "table",
        title: "Where to Sell (Ranked by Net Return)",
        headers: ["Method", "Net Price", "Effort", "Timeline"],
        rows: [
          { cells: ["Private sale (community)", "Highest", "High", "2-8 weeks"] },
          { cells: ["Bring a Trailer / Cars & Bids", "High", "Medium", "1-2 weeks"] },
          { cells: ["Consignment with dealer", "Medium", "Low", "2-8 weeks"] },
          { cells: ["Dealer trade-in", "Lowest", "Lowest", "Same day"] }
        ]
      },
      {
        type: "heading",
        content: "Creating a Listing That Sells"
      },
      {
        type: "list",
        items: [
          "Professional photos: Clean car, good lighting, multiple angles",
          "Detailed description: Full spec sheet, option codes, service history",
          "Price competitively: Research comparable completed sales",
          "Preparation: Full detail, fresh oil change, all maintenance current",
          "Documentation: Organized binder with records, window sticker, PPI report"
        ]
      }
    ]
  },
  {
    id: "best-cars",
    number: "13",
    title: "Best Cars to Hack",
    subtitle: "Which cars offer the best value retention at each price point",
    category: "strategy",
    blocks: [
      {
        type: "table",
        title: "Under $50,000",
        headers: ["Car", "Price Range", "Why It Works"],
        rows: [
          { cells: ["Porsche Cayman/Boxster (981)", "$30-45k", "Bulletproof reliability, manuals hold value"] },
          { cells: ["BMW M3/M4 (F80/F82)", "$35-50k", "Performance benchmark, strong demand"] },
          { cells: ["Maserati GranTurismo", "$25-40k", "Ferrari V8 engine, massively depreciated from $140k+"] },
          { cells: ["Jaguar F-Type V6/V8", "$30-48k", "Stunning design, at depreciation floor"] },
          { cells: ["Mercedes C63 AMG (W204)", "$25-40k", "NA V8, last of its kind, appreciating"] }
        ]
      },
      {
        type: "table",
        title: "$50,000 - $100,000",
        headers: ["Car", "Price Range", "Why It Works"],
        rows: [
          { cells: ["Porsche 911 (991)", "$55-95k", "King of value retention"] },
          { cells: ["Aston Martin V8 Vantage", "$45-75k", "Exotic looks, manual available, at floor"] },
          { cells: ["Audi R8 V8/V10", "$60-95k", "Supercar performance, daily drivable"] },
          { cells: ["Mercedes-AMG GT", "$65-90k", "Hand-built twin-turbo V8, stable values"] },
          { cells: ["Lamborghini Gallardo", "$70-100k", "Entry Lambo, values firming"] }
        ]
      },
      {
        type: "table",
        title: "$100,000 - $200,000",
        headers: ["Car", "Price Range", "Why It Works"],
        rows: [
          { cells: ["Porsche 911 Turbo/Turbo S (991)", "$100-160k", "Performance benchmark, all-weather"] },
          { cells: ["Lamborghini Huracan", "$120-180k", "Modern Lambo, at depreciation floor"] },
          { cells: ["Ferrari 458/488", "$150-200k", "Ultimate mid-engine, limited depreciation left"] },
          { cells: ["McLaren 570S/600LT", "$100-170k", "Best performance per dollar"] },
          { cells: ["Mercedes G63 AMG", "$100-160k", "Icon, massive demand, minimal depreciation"] }
        ]
      },
      {
        type: "warning",
        content: "Cars to AVOID: Maserati Ghibli, BMW 7-Series, Mercedes S-Class (non-AMG), Jaguar XJ, Fisker Karma, any first-model-year, Teslas (technology obsolescence), niche colors/specs."
      }
    ]
  },
  {
    id: "new-car-hacking",
    number: "14",
    title: "New Car Hacking",
    subtitle: "Buying new at MSRP and selling above market",
    category: "advanced",
    blocks: [
      {
        type: "text",
        content: "Some new cars sell for MORE than MSRP due to limited production and high demand. Secure an allocation at MSRP, sell for a profit."
      },
      {
        type: "heading",
        content: "How Allocations Work"
      },
      {
        type: "list",
        items: [
          "Build relationship with dealer: buy a 'lesser' model first",
          "Express interest early: get on list before model is announced",
          "Be a good customer: service at dealer, don't flip immediately",
          "Spec wisely: choose options that maximize resale value"
        ]
      },
      {
        type: "heading",
        content: "Cars That Sell Above MSRP"
      },
      {
        type: "list",
        items: [
          "Porsche GT3 / GT3 RS / GT4 RS — $50-200k above MSRP historically",
          "Ferrari (most models) — requires purchase history",
          "Lamborghini limited editions — Revuelto, STO, etc.",
          "Mercedes-AMG GT Black Series, One",
          "Ford GT, Corvette Z06/ZR1 — massive markup on desirable specs"
        ]
      },
      {
        type: "warning",
        content: "Key Risks: Anti-flip contracts (Ferrari, Porsche ban resale within 12-24mo). Market shifts can eliminate premium. Avoid first production year — higher recall risk."
      }
    ]
  },
  {
    id: "brokering",
    number: "15",
    title: "Brokering & Dealing",
    subtitle: "Turning car hacking into a business",
    category: "advanced",
    blocks: [
      {
        type: "heading",
        content: "Car Brokering"
      },
      {
        type: "text",
        content: "A broker facilitates transactions without owning inventory. Find the car for a client, negotiate, coordinate PPI/financing/transport, collect fee ($1,000-$5,000+ per deal). No inventory risk, no capital required."
      },
      {
        type: "heading",
        content: "Becoming a Licensed Dealer"
      },
      {
        type: "list",
        items: [
          "License application ($200-$1,000 depending on state)",
          "Surety bond ($25,000-$50,000)",
          "Physical location (some states require permanent lot)",
          "Insurance (garage keeper's, lot insurance)",
          "Benefits: access to dealer-only auctions, buy/sell more cars legally, dealer plates, wholesale pricing"
        ]
      }
    ]
  },
  {
    id: "wealth-transfer",
    number: "16",
    title: "Wealth Transfer",
    subtitle: "Using alternative assets to preserve and grow wealth",
    category: "wealth",
    blocks: [
      {
        type: "table",
        title: "Investment vs. Wealth Transfer",
        headers: ["Concept", "Investment", "Wealth Transfer"],
        rows: [
          { cells: ["Goal", "Put money in, get more out", "Move between assets without losing value"] },
          { cells: ["Utility", "Usually zero while invested", "You USE the asset (drive, wear)"] },
          { cells: ["Liquidity", "Varies", "Generally high (cars/watches sell fast)"] },
          { cells: ["Example", "$200k in S&P 500, wait", "$200k in GT3, drive it, sell for $200k+"] }
        ]
      },
      {
        type: "heading",
        content: "Core Principles"
      },
      {
        type: "list",
        items: [
          "Park Money vs. Spend Money: A new Camry is spending. A depreciated 911 is parking.",
          "Cost of Money: $200k at 4% = $8k/year. If car loses $0, real cost is only loan interest minus investment returns.",
          "Power of Leverage: Use bank money for car, keep cash earning returns elsewhere.",
          "Power of Liquidity: Cash available = ability to seize opportunities."
        ]
      },
      {
        type: "text",
        content: "The Stacking Model: Own multiple assets simultaneously that retain or appreciate. Combined equity across cars, watches, and art grows over time while you enjoy all of them."
      }
    ]
  },
  {
    id: "watches",
    number: "17",
    title: "Watches as Assets",
    subtitle: "Wealth transfer principles applied to luxury timepieces",
    category: "wealth",
    blocks: [
      {
        type: "list",
        title: "Why Watches?",
        items: [
          "Global currency: A Rolex Daytona has the same value in NYC, Dubai, and Tokyo",
          "Portable: $500k on your wrist vs. in a garage",
          "Liquid: Can sell a Rolex in hours",
          "Appreciating: Many models increase in value over time"
        ]
      },
      {
        type: "heading",
        content: "The 'Holy Trinity'"
      },
      {
        type: "text",
        content: "Rolex: Most liquid watch brand. Key models: Daytona (steel), Submariner, GMT-Master II. Supply restriction creates perpetual demand. Patek Philippe: Ultimate luxury. Nautilus 5711 (discontinued, prices soared), Aquanaut, Grand Complications. Audemars Piguet: Royal Oak is the icon. Steel models trade above retail."
      },
      {
        type: "table",
        title: "Collectible vs. Not",
        headers: ["Collectible (Retains Value)", "Not Collectible (Depreciates)"],
        rows: [
          { cells: ["Limited production mechanical", "Quartz watches"] },
          { cells: ["Discontinued high-demand models", "Fashion brand watches"] },
          { cells: ["Steel sport watches (Holy Trinity)", "Mass-produced models"] },
          { cells: ["Complete set (box, papers)", "Without documentation"] }
        ]
      }
    ]
  },
  {
    id: "sales-mastery",
    number: "18",
    title: "Luxury Sales Mastery",
    subtitle: "The art and science of buying and selling luxury goods",
    category: "sales",
    blocks: [
      {
        type: "text",
        content: "A complete sales framework covering 20 lessons: from understanding luxury (experience, not just price) to becoming an institution in your market."
      },
      {
        type: "heading",
        content: "Key Concepts"
      },
      {
        type: "list",
        items: [
          "From Serving to Advising: Salespeople serve ('here's what we have'). Advisors guide ('based on your goals, do this'). Advisors earn more and get referrals.",
          "3 Metrics of Knowledge: Technical (specs), Market (pricing/trends), Client (buyer motivations).",
          "Pre-Qualifying: Can they pay? Are they serious? What's their timeline?",
          "Pricing: Data-driven creates confidence. Know your number, have comparable sales as backup.",
          "Positioning for Objections: Anticipate every objection with data-backed responses.",
          "Negotiations: In luxury, never haggle — negotiate with VALUE. Add value instead of dropping price."
        ]
      },
      {
        type: "heading",
        content: "3 Types of Sellers & How to Buy"
      },
      {
        type: "list",
        items: [
          "Motivated sellers: Need cash fast (divorce, move). Best deals, fastest closings.",
          "Informed sellers: Know their car's value. Negotiate on terms, not just price.",
          "Emotional sellers: Attached to car, may overprice. Requires patience and rapport."
        ]
      },
      {
        type: "insight",
        content: "The ultimate goal: Become an Institution. When people think of buying/selling exotic cars, they think of YOU."
      }
    ]
  },
  {
    id: "financial-ladder",
    number: "19",
    title: "The Financial Ladder",
    subtitle: "From $30k to $300k+ in systematic steps",
    category: "strategy",
    blocks: [
      {
        type: "card",
        title: "Level 1: Entry Luxury ($30k - $50k)",
        content: "Timeline: 12-18 months. Cars: Porsche Cayman, BMW M3, Maserati GranTurismo. Goal: Learn the system, build credit history, build lender relationships. Exit: sell at break-even, use equity for Level 2."
      },
      {
        type: "card",
        title: "Level 2: Mid-Range ($50k - $80k)",
        content: "Timeline: 12-18 months. Cars: Porsche 911, Aston Martin V8 Vantage, Audi R8. Goal: Prove to lenders you handle $50k+ debt, expand network. Exit: equity rollover."
      },
      {
        type: "card",
        title: "Level 3: True Exotic ($80k - $150k)",
        content: "Timeline: 12-18 months. Cars: Lambo Gallardo/Huracan, Ferrari F430/458, McLaren 570S. Goal: Established credit, multiple lender relationships. Exit: profit becomes realistic."
      },
      {
        type: "card",
        title: "Level 4: Hypercar Territory ($150k - $300k+)",
        content: "Timeline: Ongoing. Cars: Aventador, 488/F8, GT3 RS, Rolls-Royce. Goal: Multiple cars simultaneously, stacking equity, new car allocations. Repeat indefinitely."
      },
      {
        type: "formula",
        content: "TOTAL TIMELINE: 3-5 years from $0 to $200k+ ownership\nTOTAL OUT-OF-POCKET: If executed correctly, $0-$5k net per level\nEquity carries from car to car — never starting over"
      }
    ]
  },
  {
    id: "case-studies",
    number: "20",
    title: "Case Studies & Results",
    subtitle: "Real numbers from real deals",
    category: "strategy",
    blocks: [
      {
        type: "table",
        title: "Member Results (from public sales page)",
        headers: ["Member", "Car", "Result"],
        rows: [
          { cells: ["Faizan", "Rolls Royce Ghost", "$294/month"] },
          { cells: ["Christian", "McLaren 600LT", "+$17,000 profit"] },
          { cells: ["Michael", "Aston Martin", "$387/month"] },
          { cells: ["Gabor", "Mercedes AMG GTS", "$250/month"] },
          { cells: ["Andrew", "Lamborghini ($330k)", "FREE — zero cost"] },
          { cells: ["Akshay", "Lamborghini", "+$916/mo (paid to drive)"] },
          { cells: ["Kirill", "Lexus RC-F", "$250/month"] },
          { cells: ["Vale", "Porsche Macan GTS", "+$1,500 profit"] },
          { cells: ["Omar", "Audi R8 V10+", "$667/month"] }
        ]
      },
      {
        type: "heading",
        content: "PJ Ghadimi's Deals (titles from public site)"
      },
      {
        type: "list",
        items: [
          "Rolls Royce Ghost: Got PAID $2,000/month to drive it",
          "Aventador: Got PAID $2,500/month to drive it",
          "BMW M5: Made $1,400/month driving it",
          "Classic Ferrari: Made $45,000 in 3 months",
          "Quarter-million Porsche: Owned for less than $100/month",
          "Rare Bentley: Made $8,500 in 60 days",
          "McLaren 570S: Lost $20k (what went wrong — mistake case study)",
          "Huracan Performante Spyder: Lost $40k (mistake case study)"
        ]
      },
      {
        type: "warning",
        content: "These represent best outcomes from 22,000+ members. The site's own disclaimer states 'results are not typical.' The system requires research, patience, and discipline. PJ himself published loss case studies ($20-40k). The skill is making more good deals than bad."
      }
    ]
  }
];
