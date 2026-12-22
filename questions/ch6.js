// Chapter 6: Inventory and Merchandising Operations
QUESTIONS.push(
  { ch: 6, q: "Which statement is true?",
    o: ["Gross profit is net sales revenue minus cost of goods sold.",
        "A service company buys finished products from suppliers and resells them.",
        "The Sales Revenue account is used only for sales made on credit.",
        "An invoice is the document a buyer sends to a seller to request payment."],
    a: 0, e: "Gross profit = Net sales − Cost of goods sold. A merchandiser (not a service company) resells products, Sales Revenue records cash and credit sales, and the invoice is the seller's request for payment from the buyer." },

  { ch: 6, q: "Sales discounts should appear in the financial statements as",
    o: ["an operating expense.", "a deduction from sales revenue.", "a current liability.", "an addition to inventory."],
    a: 1, e: "Sales discounts are contra-revenue: Net sales = Sales revenue − Sales returns and allowances − Sales discounts." },

  { ch: 6, q: "How is merchandise inventory classified in the financial statements?",
    o: ["As an expense", "As a contra account to Cost of Goods Sold", "As a current asset", "As a current liability"],
    a: 2, e: "Inventory is goods the company owns and expects to sell within its operating cycle, so it is a current asset. It becomes an expense (cost of goods sold) only when it is sold." },

  { ch: 6, q: "When applying the lower of cost and net realizable value (NRV) rule, NRV means",
    o: ["the current cost to replace the item.", "original cost plus a normal profit margin.", "original cost less physical deterioration.", "estimated selling price less the estimated costs to complete and sell."],
    a: 3, e: "Under IAS 2, net realizable value is the estimated selling price in the ordinary course of business less the estimated costs of completion and the costs necessary to make the sale." },

  { ch: 6, q: "During a period of rising prices, which inventory costing method gives the highest net income and the highest inventory value?",
    o: ["FIFO", "LIFO", "Weighted-average", "Specific identification"],
    a: 0, e: "FIFO sends the oldest (cheapest) costs to cost of goods sold, so COGS is lowest and net income highest. Ending inventory is left at the newest (highest) costs." },

  { ch: 6, q: "Which statement is true?",
    o: ["When prices are rising, FIFO gives the lowest ending inventory value.",
        "Applying the lower of cost and NRV rule can report inventory at less than its cost.",
        "Overstating ending inventory in 20X7 understates 20X7 net income.",
        "FIFO best matches current costs against current revenues."],
    a: 1, e: "If NRV falls below cost, inventory is written down to NRV, below cost. The others are false: with rising prices LIFO gives the lowest ending inventory, overstating ending inventory overstates net income, and LIFO (not FIFO) matches the most recent costs against revenue." },

  { ch: 6, q: "Coral Bay Ltd's goods available for sale totalled $154,000. Beginning inventory was $62,000 and ending inventory is $49,000. Cost of goods sold is",
    o: ["$92,000.", "$167,000.", "$105,000.", "$203,000."],
    a: 2, e: "COGS = Goods available − Ending inventory = $154,000 − $49,000 = $105,000. Beginning inventory is already included in goods available." },

  { ch: 6, q: "Kestrel Company had cost of goods sold of $212,000. Beginning and ending inventories were $24,000 and $37,000. Purchases for the period must have been",
    o: ["$199,000.", "$249,000.", "$273,000.", "$225,000."],
    a: 3, e: "Beginning inventory + Purchases − Ending inventory = COGS, so Purchases = $212,000 + $37,000 − $24,000 = $225,000." },

  { ch: 6, q: "Beginning inventory is $90,000, net purchases are $310,000 and net sales total $520,000. The normal gross profit rate is 35%. Using the gross profit method, estimated ending inventory is",
    o: ["$62,000", "$218,000", "$182,000", "$120,000"],
    a: 0, e: "Estimated COGS = $520,000 × (1 − 0.35) = $338,000. Goods available = $90,000 + $310,000 = $400,000. Ending inventory = $400,000 − $338,000 = $62,000." },

  { ch: 6, q: "An overstatement of ending inventory in one period results in",
    o: ["an understatement of the beginning inventory of the next period.", "an understatement of net income of the next period.", "an overstatement of net income of the next period.", "no effect on net income of the next period."],
    a: 1, e: "This year's ending inventory is next year's beginning inventory. Next year's beginning inventory is overstated, so next year's COGS is overstated and its net income understated. The error reverses over the two years." },

  { ch: 6, q: "Under a perpetual inventory system, which entry records the cost side of a sale of merchandise?",
    o: ["Debit Inventory; credit Cost of Goods Sold", "Debit Accounts Receivable; credit Sales Revenue", "Debit Cost of Goods Sold; credit Inventory", "Debit Purchases; credit Accounts Payable"],
    a: 2, e: "A perpetual system records the sale (Dr Accounts Receivable, Cr Sales Revenue) and moves the goods out at cost (Dr Cost of Goods Sold, Cr Inventory). A Purchases account is used only in a periodic system." },

  { ch: 6, q: "At year-end, goods shipped FOB shipping point are still in transit. Which company includes them in its inventory?",
    o: ["The seller, until the goods arrive", "Neither company until the goods arrive", "Both companies, split equally", "The buyer"],
    a: 3, e: "Under FOB shipping point, ownership passes to the buyer as soon as the goods leave the seller's premises, so the buyer counts goods in transit." },

  { ch: 6, q: "Mira Ltd holds goods on consignment for Tolan Co. Whose Balance Sheet reports these goods as inventory until they are sold?",
    o: ["Tolan Co., the consignor", "Mira Ltd, the consignee", "Both companies", "Neither company"],
    a: 0, e: "The consignor keeps ownership of consigned goods until they are sold, so Tolan reports them. Mira only holds and sells them for Tolan." },

  { ch: 6, q: "Which inventory costing method is not permitted under IFRS (IAS 2)?",
    o: ["FIFO", "LIFO", "Weighted-average", "Specific identification"],
    a: 1, e: "IAS 2 allows specific identification, FIFO and weighted-average. LIFO is prohibited under IFRS." },

  { ch: 6, q: "Which cost is included in the cost of inventory?",
    o: ["Freight-out to deliver goods to customers", "Sales commissions", "Freight-in paid to bring goods to the warehouse", "Advertising for the products"],
    a: 2, e: "Inventory cost includes every cost to bring the goods to their present location and condition, such as the purchase price and freight-in. Freight-out, commissions and advertising are selling expenses." },

  { ch: 6, q: "Willow Ltd had cost of goods sold of $630,000, beginning inventory of $80,000 and ending inventory of $100,000. Inventory turnover is",
    o: ["6.3 times.", "7.9 times.", "3.5 times.", "7.0 times."],
    a: 3, e: "Average inventory = ($80,000 + $100,000) / 2 = $90,000. Inventory turnover = COGS / Average inventory = $630,000 / $90,000 = 7.0 times." },

  { ch: 6, q: "A company's inventory turnover is 5 times a year. Using a 365-day year, its days' inventory outstanding is about",
    o: ["73 days.", "5 days.", "60 days.", "1,825 days."],
    a: 0, e: "Days' inventory outstanding = 365 / Inventory turnover = 365 / 5 = 73 days." },

  { ch: 6, q: "When inventory prices are falling, which costing method gives the lowest cost of goods sold?",
    o: ["FIFO", "LIFO", "Weighted-average", "All methods give the same cost of goods sold"],
    a: 1, e: "With falling prices the newest units are the cheapest. LIFO expenses the newest costs, so COGS is lowest. FIFO expenses the older, higher costs." },

  { ch: 6, q: "A car dealer sells unique vehicles, each with its own serial number and invoice cost. Which costing method fits best?",
    o: ["FIFO", "Weighted-average", "Specific identification", "LIFO"],
    a: 2, e: "Specific identification assigns each item its actual cost. It suits high-value items that are not interchangeable, such as cars or jewellery." },

  { ch: 6, q: "Ending inventory for 20X6 was understated by $6,000. What is the effect on the 20X6 financial statements?",
    o: ["COGS understated and net income overstated by $6,000", "COGS and net income both understated by $6,000", "No effect on net income", "COGS overstated and net income understated by $6,000"],
    a: 3, e: "COGS = Goods available − Ending inventory. Ending inventory that is $6,000 too low makes COGS $6,000 too high, so gross profit and net income are $6,000 too low." },

  // Situations (2 questions each)
  { ch: 6,
    s: `<p>Lumen Pte Ltd uses a periodic inventory system. It sold 45 units during the year.</p>
        <table><tr><th></th><th class="n">Units</th><th class="n">Unit cost</th><th class="n">Total cost</th></tr>
        <tr><td>Beginning inventory</td><td class="n">20</td><td class="n">$8</td><td class="n">$160</td></tr>
        <tr><td>Purchase, Mar 10</td><td class="n">30</td><td class="n">10</td><td class="n">300</td></tr>
        <tr><td>Purchase, Sep 22</td><td class="n">10</td><td class="n">13</td><td class="n">130</td></tr></table>`,
    qs: [
      { q: "Lumen uses FIFO. Cost of goods sold for the period is",
        o: ["$470", "$410", "$442.50", "$180"],
        a: 1, e: "FIFO sells the oldest units first: 20 × $8 + 25 × $10 = $160 + $250 = $410." },
      { q: "Lumen's weighted-average cost of ending inventory is",
        o: ["$120.00", "$180.00", "$147.50", "$442.50"],
        a: 2, e: "Average cost = $590 / 60 units = $9.8333 per unit. Ending inventory = 15 units (60 − 45) × $9.8333 = $147.50." }
    ] },

  { ch: 6,
    s: `<p>Harbor Lights Ltd uses a periodic system. It sold 90 units at $40 each during the year.</p>
        <table><tr><th></th><th class="n">Units</th><th class="n">Unit cost</th><th class="n">Total cost</th></tr>
        <tr><td>Beginning inventory</td><td class="n">40</td><td class="n">$20</td><td class="n">$800</td></tr>
        <tr><td>Purchase, May 4</td><td class="n">50</td><td class="n">22</td><td class="n">1,100</td></tr>
        <tr><td>Purchase, Oct 18</td><td class="n">30</td><td class="n">25</td><td class="n">750</td></tr></table>`,
    qs: [
      { q: "Harbor Lights' LIFO cost of ending inventory would be",
        o: ["$600", "$750", "$662.50", "$2,050"],
        a: 0, e: "120 units available − 90 sold = 30 units left. LIFO leaves the oldest costs in ending inventory: 30 × $20 = $600." },
      { q: "Using FIFO, Harbor Lights' gross profit is",
        o: ["$1,550", "$1,612.50", "$2,850", "$1,700"],
        a: 3, e: "Sales = 90 × $40 = $3,600. FIFO COGS = 40 × $20 + 50 × $22 = $1,900. Gross profit = $3,600 − $1,900 = $1,700." }
    ] },

  { ch: 6,
    s: `<p>Ridgeway Company reports the following for the year:</p>
        <table><tr><td>Beginning inventory</td><td class="n">$34,000</td></tr>
        <tr><td>Ending inventory</td><td class="n">41,000</td></tr>
        <tr><td>Net sales</td><td class="n">210,000</td></tr>
        <tr><td>Purchases</td><td class="n">118,000</td></tr>
        <tr><td>Purchase returns and allowances</td><td class="n">6,000</td></tr>
        <tr><td>Freight-in</td><td class="n">4,000</td></tr></table>`,
    qs: [
      { q: "Cost of goods sold for the period is",
        o: ["$115,000", "$109,000", "$105,000", "$150,000"],
        a: 1, e: "COGS = $34,000 + $118,000 − $6,000 + $4,000 − $41,000 = $109,000." },
      { q: "What is Ridgeway's gross profit percentage (rounded to the nearest percent)?",
        o: ["52%", "45%", "48%", "56%"],
        a: 2, e: "Gross profit = $210,000 − $109,000 = $101,000. Gross profit % = $101,000 / $210,000 = 48.1% ≈ 48%." }
    ] },

  { ch: 6,
    s: `<p>A fire destroyed all of Ocean Crest Ltd's inventory on June 30. Its records show:</p>
        <table><tr><td>Inventory, January 1</td><td class="n">$76,000</td></tr>
        <tr><td>Net purchases, January–June</td><td class="n">244,000</td></tr>
        <tr><td>Net sales, January–June</td><td class="n">380,000</td></tr>
        <tr><td>Normal gross profit rate</td><td class="n">40%</td></tr></table>`,
    qs: [
      { q: "Using the gross profit method, estimated cost of goods sold for January–June is",
        o: ["$152,000", "$320,000", "$244,000", "$228,000"],
        a: 3, e: "Estimated COGS = Net sales × (1 − gross profit rate) = $380,000 × 0.60 = $228,000." },
      { q: "The estimated cost of the inventory destroyed by the fire is",
        o: ["$92,000", "$168,000", "$60,000", "$16,000"],
        a: 0, e: "Goods available = $76,000 + $244,000 = $320,000. Ending inventory = $320,000 − $228,000 = $92,000." }
    ] },

  { ch: 6,
    s: `<p>Pinecrest Ltd reported net income of $85,000 for 20X6 and $92,000 for 20X7. An audit later finds that ending inventory at December 31, 20X6 was overstated by $7,000. Ending inventory for 20X7 is correct.</p>`,
    qs: [
      { q: "What is Pinecrest's correct net income for 20X6?",
        o: ["$92,000", "$78,000", "$85,000", "$71,000"],
        a: 1, e: "Overstated ending inventory understates COGS and overstates net income. Correct 20X6 net income = $85,000 − $7,000 = $78,000." },
      { q: "What is Pinecrest's correct net income for 20X7?",
        o: ["$85,000", "$92,000", "$99,000", "$106,000"],
        a: 2, e: "20X7 beginning inventory was overstated, so 20X7 COGS was overstated and net income understated by $7,000. Correct 20X7 net income = $92,000 + $7,000 = $99,000." }
    ] },

  { ch: 6,
    s: `<p>Garnet Ltd applies the lower of cost and NRV item by item. At year-end:</p>
        <table><tr><th>Item</th><th class="n">Cost</th><th class="n">Est. selling price</th><th class="n">Est. costs to sell</th></tr>
        <tr><td>Lamps</td><td class="n">$12,000</td><td class="n">$15,000</td><td class="n">$1,000</td></tr>
        <tr><td>Rugs</td><td class="n">18,000</td><td class="n">17,500</td><td class="n">1,500</td></tr>
        <tr><td>Mirrors</td><td class="n">9,000</td><td class="n">10,000</td><td class="n">1,600</td></tr></table>`,
    qs: [
      { q: "What total inventory write-down should Garnet record?",
        o: ["$600", "$2,000", "$500", "$2,600"],
        a: 3, e: "NRV = selling price − costs to sell. Lamps: NRV $14,000 is above cost, no write-down. Rugs: NRV $16,000, write down $2,000. Mirrors: NRV $8,400, write down $600. Total = $2,600." },
      { q: "At what amount should Garnet report inventory on its Balance Sheet?",
        o: ["$36,400", "$39,000", "$38,400", "$42,500"],
        a: 0, e: "Lower of cost and NRV per item: $12,000 + $16,000 + $8,400 = $36,400 (cost of $39,000 less the $2,600 write-down)." }
    ] },

  { ch: 6,
    s: `<p>Maple Retail Ltd reports:</p>
        <table><tr><td>Net sales</td><td class="n">$900,000</td></tr>
        <tr><td>Cost of goods sold</td><td class="n">540,000</td></tr>
        <tr><td>Beginning inventory</td><td class="n">55,000</td></tr>
        <tr><td>Ending inventory</td><td class="n">65,000</td></tr></table>`,
    qs: [
      { q: "Maple's inventory turnover is",
        o: ["15.0 times", "9.0 times", "8.3 times", "4.5 times"],
        a: 1, e: "Average inventory = ($55,000 + $65,000) / 2 = $60,000. Turnover = COGS / Average inventory = $540,000 / $60,000 = 9.0 times. Use COGS, not sales." },
      { q: "Maple's days' inventory outstanding (365-day year) is about",
        o: ["9 days", "24 days", "41 days", "81 days"],
        a: 2, e: "Days' inventory outstanding = 365 / 9.0 = 40.6 ≈ 41 days." }
    ] }
);
