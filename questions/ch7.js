// Chapter 7: PPE and Intangibles
QUESTIONS.push(
  { ch: 7, q: "Bayview Ltd paid $2,400,000 for a tract of land, a building and some equipment. Appraised values were: land $1,350,000, building $1,050,000, equipment $600,000. What is the cost of the land?",
    o: ["$1,350,000", "$1,080,000", "$800,000", "$1,050,000"],
    a: 1, e: "Allocate the lump sum by relative values: total appraised value = $3,000,000. Land = $1,350,000 / $3,000,000 = 45% × $2,400,000 = $1,080,000." },

  { ch: 7, q: "Which statement about depreciation is false?",
    o: ["Depreciation allocates the cost of PPE over its useful life.",
        "Depreciation matches the cost of an asset with the revenue it helps earn.",
        "Depreciation sets aside a cash fund to replace the asset at the end of its useful life.",
        "Cost minus accumulated depreciation equals the asset's book value."],
    a: 2, e: "Depreciation is a cost-allocation process. It does not create or set aside any cash to replace the asset." },

  { ch: 7, q: "A company bought a machine for $40,000 on January 1. It is expected to last 4 years and has a residual value of $4,000. Using double-declining-balance, accumulated depreciation at the end of year 2 will be",
    o: ["$18,000", "$27,000", "$20,000", "$30,000"],
    a: 3, e: "DDB rate = 2/4 = 50% of book value (ignore residual until the end). Year 1: $40,000 × 50% = $20,000. Year 2: $20,000 × 50% = $10,000. Accumulated = $30,000." },

  { ch: 7, q: "Which of the following is not a capital expenditure?",
    o: ["An oil change and tune-up of a delivery van", "A major engine overhaul that extends a truck's useful life", "Adding a new wing to a building", "The cost of installing a new machine"],
    a: 0, e: "A tune-up is ordinary maintenance (a revenue expenditure), so it is expensed. The others increase capacity or useful life, or are needed to get the asset ready for use, so they are capitalized." },

  { ch: 7, q: "Which of these assets does not have its carrying amount reduced through depreciation, depletion or amortization?",
    o: ["Land improvements", "Goodwill", "Mineral deposits", "A patent"],
    a: 1, e: "Goodwill has an indefinite life, so it is not amortized. It is tested for impairment instead. Land improvements are depreciated, minerals depleted and patents amortized." },

  { ch: 7, q: "Why would a business choose an accelerated depreciation method for tax purposes?",
    o: ["It gives more total depreciation over the asset's life than straight-line.", "It ignores residual value, so it is easier to calculate.", "It produces a larger gain when the asset is sold.", "It gives larger deductions in the early years, which lowers tax payments early in the asset's life."],
    a: 3, e: "Accelerated methods front-load depreciation. Total depreciation over the life is the same as straight-line, but higher early deductions defer tax payments." },

  { ch: 7, q: "A company paid $360,000 for an oil well estimated to hold 120,000 barrels, with an eight-year life and no residual value. In year 1 it extracts and sells 25,000 barrels. Depletion expense for year 1 is",
    o: ["$75,000", "$45,000", "$90,000", "$30,000"],
    a: 0, e: "Depletion works like units-of-production: $360,000 / 120,000 barrels = $3 per barrel × 25,000 barrels = $75,000. The eight-year life is not used." },

  { ch: 7, q: "Which of the following is not an intangible asset?",
    o: ["A copyright", "A franchise", "Land held for a future plant site", "Goodwill"],
    a: 2, e: "Land is a tangible asset (it is not used yet, so it is often shown as an investment). Copyrights, franchises and goodwill have no physical form and are intangible assets." },

  { ch: 7, q: "Which cost is not part of the cost of land?",
    o: ["Real estate commission paid on the purchase", "Cost of demolishing an old building on the site", "Back property taxes the buyer agreed to pay", "Cost of paving a parking lot and installing lights"],
    a: 3, e: "Paving and lighting are land improvements: they wear out, so they go in a separate account and are depreciated. The other costs get the land ready for use and are part of the land's cost." },

  { ch: 7, q: "Why is land not depreciated?",
    o: ["Its useful life is unlimited.", "Its market value always rises.", "It is not used in operations.", "IFRS requires land to be revalued every year."],
    a: 0, e: "Depreciation allocates cost over a limited useful life. Land does not wear out, so its life is unlimited and it is not depreciated." },

  { ch: 7, q: "A machine costing $90,000 with a $10,000 residual value is expected to produce 400,000 units. In year 2 it produces 70,000 units. Units-of-production depreciation for year 2 is",
    o: ["$15,750", "$14,000", "$16,000", "$22,500"],
    a: 1, e: "Rate = ($90,000 − $10,000) / 400,000 units = $0.20 per unit. Year 2 depreciation = 70,000 × $0.20 = $14,000." },

  { ch: 7, q: "Under IFRS (IAS 38), how are research and development costs treated?",
    o: ["Research and development are both expensed.", "Research and development are both capitalized.", "Research costs are expensed; development costs are capitalized once specific criteria are met.", "Research costs are capitalized; development costs are expensed."],
    a: 2, e: "IAS 38 requires research costs to be expensed. Development costs are capitalized as an intangible asset once criteria such as technical feasibility and probable future benefits are met." },

  { ch: 7, q: "On January 1, a company paid $480,000 for a patent with a remaining legal life of 15 years. It expects the patent to be useful for 8 years. Annual amortization is",
    o: ["$32,000", "$24,000", "$96,000", "$60,000"],
    a: 3, e: "Amortize over the shorter of legal life and useful life: $480,000 / 8 years = $60,000 per year." },

  { ch: 7, q: "A company spent $50,000 on routine repairs but debited the Equipment account. Ignoring depreciation, what is the effect in the year of the error?",
    o: ["Expenses are understated and net income is overstated.", "Expenses are overstated and net income is understated.", "Total assets are understated.", "There is no effect on net income."],
    a: 0, e: "Routine repairs are an expense. Capitalizing them leaves expenses $50,000 too low, so net income (and total assets) are $50,000 too high." },

  { ch: 7, q: "Net sales were $1,800,000. Net PPE was $560,000 at the start of the year and $640,000 at the end. The fixed asset turnover is",
    o: ["2.81 times", "3.0 times", "3.21 times", "1.5 times"],
    a: 1, e: "Average net PPE = ($560,000 + $640,000) / 2 = $600,000. Fixed asset turnover = $1,800,000 / $600,000 = 3.0 times." },

  { ch: 7, q: "Under IAS 36, an asset's recoverable amount is",
    o: ["the lower of its fair value less costs to sell and its value in use.", "its original cost less accumulated depreciation.", "the higher of its fair value less costs to sell and its value in use.", "its fair value on the Balance Sheet date."],
    a: 2, e: "Recoverable amount = higher of (fair value less costs to sell) and (value in use, the present value of expected future cash flows). If carrying amount is above it, the asset is impaired." },

  { ch: 7, q: "After initial recognition, IFRS lets a company measure a class of PPE using",
    o: ["only the cost model.", "fair value with all changes in profit or loss.", "replacement cost.", "either the cost model or the revaluation model."],
    a: 3, e: "IAS 16 allows a choice of the cost model (cost less accumulated depreciation and impairment) or the revaluation model, applied to an entire class of PPE." },

  { ch: 7, q: "Over an asset's full useful life, compared with straight-line, double-declining-balance gives",
    o: ["the same total depreciation, but more in the early years.", "more total depreciation.", "less total depreciation.", "the same depreciation each year."],
    a: 0, e: "Both methods depreciate the same total (cost − residual value). DDB simply puts more of it in the early years and less in the later years." },

  { ch: 7, q: "The book value of a PPE item is",
    o: ["its current market value.", "its cost minus accumulated depreciation.", "its cost minus residual value.", "accumulated depreciation minus residual value."],
    a: 1, e: "Book value (carrying amount) = Cost − Accumulated depreciation. It is not a market value. Cost − residual value is the depreciable cost." },

  { ch: 7, q: "Hollis Ltd bought a machine listed at $70,000 and took a 2% cash discount. It paid $1,500 freight-in, $800 for installation and testing, and $1,200 for insurance covering the first year of operation. The machine's cost is",
    o: ["$72,300", "$72,100", "$70,900", "$73,500"],
    a: 2, e: "Cost = net price $68,600 ($70,000 × 98%) + freight $1,500 + installation $800 = $70,900. Insurance once the machine is in use is an operating expense." },

  // Situations
  { ch: 7,
    s: `<p>On April 1, 20X5, Corvan Ltd bought equipment for $84,000. Estimated useful life is 8 years and residual value is $4,000. Corvan uses straight-line depreciation and has a December 31 year-end.</p>`,
    qs: [
      { q: "What is depreciation expense for 20X5?",
        o: ["$10,000", "$7,875", "$10,500", "$7,500"],
        a: 3, e: "Annual depreciation = ($84,000 − $4,000) / 8 = $10,000. April 1 to December 31 is 9 months: $10,000 × 9/12 = $7,500." },
      { q: "What is the equipment's book value at December 31, 20X7?",
        o: ["$56,500", "$54,000", "$66,500", "$52,500"],
        a: 0, e: "Accumulated depreciation = $7,500 (20X5) + $10,000 (20X6) + $10,000 (20X7) = $27,500. Book value = $84,000 − $27,500 = $56,500." }
    ] },

  { ch: 7,
    s: `<p>On January 1, 20X6, Delmar Co. bought a machine for $50,000. Estimated useful life is 5 years and residual value is $5,000. Year-end is December 31.</p>`,
    qs: [
      { q: "If Delmar uses double-declining-balance, depreciation for 20X7 is",
        o: ["$9,000", "$12,000", "$10,800", "$20,000"],
        a: 1, e: "DDB rate = 2/5 = 40%. 20X6: $50,000 × 40% = $20,000. 20X7: ($50,000 − $20,000) × 40% = $12,000." },
      { q: "Instead, Delmar uses straight-line and sells the machine on July 1, 20X8 for $28,000. The result of the sale is",
        o: ["a gain of $5,000.", "a loss of $4,000.", "a gain of $500.", "a loss of $500."],
        a: 2, e: "Straight-line = $45,000 / 5 = $9,000 a year. To July 1, 20X8 is 2.5 years: accumulated depreciation $22,500, book value $27,500. Gain = $28,000 − $27,500 = $500." }
    ] },

  { ch: 7,
    s: `<p>Fenwick Logistics bought a truck for $45,000. Residual value is $5,000. Estimated life is 4 years or 200,000 kilometres. In year 1 the truck is driven 60,000 km.</p>`,
    qs: [
      { q: "Units-of-production depreciation for year 1 is",
        o: ["$13,500", "$10,000", "$22,500", "$12,000"],
        a: 3, e: "Rate = ($45,000 − $5,000) / 200,000 km = $0.20 per km × 60,000 km = $12,000." },
      { q: "Double-declining-balance depreciation for year 1 is",
        o: ["$22,500", "$20,000", "$10,000", "$11,250"],
        a: 0, e: "DDB rate = 2/4 = 50% of book value, ignoring residual value: $45,000 × 50% = $22,500." }
    ] },

  { ch: 7,
    s: `<p>Glenhurst Ltd paid $600,000 for land, a building and equipment. Market values at the purchase date were:</p>
        <table><tr><td>Land</td><td class="n">$250,000</td></tr>
        <tr><td>Building</td><td class="n">400,000</td></tr>
        <tr><td>Equipment</td><td class="n">150,000</td></tr></table>`,
    qs: [
      { q: "What cost should Glenhurst record for the building?",
        o: ["$400,000", "$300,000", "$200,000", "$240,000"],
        a: 1, e: "Total market value = $800,000. Building = $400,000 / $800,000 = 50% × $600,000 = $300,000." },
      { q: "The building is depreciated straight-line over 25 years with no residual value. Annual depreciation is",
        o: ["$16,000", "$24,000", "$12,000", "$8,000"],
        a: 2, e: "Use the allocated cost, not the market value: $300,000 / 25 = $12,000 per year." }
    ] },

  { ch: 7,
    s: `<p>Halden Co. bought equipment for $120,000 with no residual value and a 10-year life, using straight-line depreciation. After 4 full years, Halden revises its estimates: the equipment will last only 4 more years and will have a residual value of $8,000.</p>`,
    qs: [
      { q: "What is the equipment's book value at the start of year 5?",
        o: ["$48,000", "$64,000", "$80,000", "$72,000"],
        a: 3, e: "Annual depreciation = $120,000 / 10 = $12,000. After 4 years, accumulated depreciation = $48,000, so book value = $72,000." },
      { q: "What is the new annual depreciation from year 5 on?",
        o: ["$16,000", "$18,000", "$14,000", "$12,000"],
        a: 0, e: "A change in estimate is applied prospectively: (book value $72,000 − residual $8,000) / 4 remaining years = $16,000." }
    ] },

  { ch: 7,
    s: `<p>At year-end, Ironvale Ltd reviews a machine for impairment:</p>
        <table><tr><td>Carrying amount</td><td class="n">$260,000</td></tr>
        <tr><td>Fair value less costs to sell</td><td class="n">205,000</td></tr>
        <tr><td>Value in use</td><td class="n">230,000</td></tr></table>`,
    qs: [
      { q: "What is the machine's recoverable amount?",
        o: ["$205,000", "$230,000", "$260,000", "$435,000"],
        a: 1, e: "Recoverable amount is the higher of fair value less costs to sell ($205,000) and value in use ($230,000), so $230,000." },
      { q: "What impairment loss should Ironvale recognize?",
        o: ["$55,000", "$0", "$30,000", "$25,000"],
        a: 2, e: "Impairment loss = Carrying amount − Recoverable amount = $260,000 − $230,000 = $30,000, recognized in profit or loss." }
    ] },

  { ch: 7,
    s: `<p>Jasper Group paid $9.0 million cash to buy 100% of Kilo Ltd. At the acquisition date, Kilo's assets had a fair value of $14.0 million and its liabilities a fair value of $7.5 million. Kilo's own books showed equity of $5.0 million.</p>`,
    qs: [
      { q: "How much goodwill does Jasper recognize?",
        o: ["$4.0 million", "$5.0 million", "$1.5 million", "$2.5 million"],
        a: 3, e: "Goodwill = Price paid − Fair value of net assets = $9.0m − ($14.0m − $7.5m) = $9.0m − $6.5m = $2.5m. Book values are not used." },
      { q: "How does Jasper account for this goodwill after the acquisition?",
        o: ["It is not amortized, and it is tested for impairment at least once a year.", "It is amortized straight-line over 40 years.", "It is expensed immediately.", "It is revalued upward to fair value each year."],
        a: 0, e: "Under IFRS, goodwill has an indefinite life. It is not amortized but is tested for impairment at least annually." }
    ] }
);
