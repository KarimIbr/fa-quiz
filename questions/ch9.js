// Chapter 9: Liabilities
QUESTIONS.push(
  { ch: 9, q: "Which of the following is not an estimated liability?",
    o: ["Income taxes expected to be payable", "Allowance for impairment of accounts receivable", "Product warranties", "Employee retirement obligations"],
    a: 1, e: "The allowance for impairment of receivables is a contra asset (it reduces receivables), not a liability. The others are obligations whose amounts must be estimated." },

  { ch: 9, q: "At year-end, a company's estimated obligation for warranty repairs on products already sold is best described as",
    o: ["a contingent liability disclosed only in the notes.", "an unrecognized commitment.", "a liability (provision) recognized on the Balance Sheet.", "an equity reserve."],
    a: 2, e: "The sales have already happened, so an obligation exists and its cost is probable and can be estimated. It is recognized as a liability (provision for warranties)." },

  { ch: 9, q: "Soundwave Ltd grants a 90-day warranty on its speakers. Historically 2% of units are defective, with an average repair cost of $60. May sales were 3,000 units for $450,000, and 45 defective units were returned in May. What entry records warranty expense at May 31?",
    o: ["Debit Warranty Expense, credit Provision for Warranty Repairs, $2,700", "Debit Warranty Expense, credit Cash, $3,600", "No entry is needed at May 31", "Debit Warranty Expense, credit Provision for Warranty Repairs, $3,600"],
    a: 3, e: "Expense is based on units sold, not units returned: 2% × 3,000 × $60 = $3,600, credited to the provision. Repairs made later reduce the provision." },

  { ch: 9, q: "Lens Co. sells one product with a 60-day warranty. It estimates 5% of units will be defective, at an average repair cost of $30. In its first month it sold 1,200 units, and 25 defective units were repaired by month-end. The warranty provision at month-end should be",
    o: ["$1,050", "$1,800", "$750", "$2,550"],
    a: 0, e: "Warranty expense = 1,200 × 5% × $30 = $1,800. Repairs so far = 25 × $30 = $750. Provision = $1,800 − $750 = $1,050." },

  { ch: 9, q: "Under IAS 37, a provision for a lawsuit should be recognized when",
    o: ["the amount would be due within one year.", "an outflow of resources is probable and the amount can be reliably estimated.", "the lawsuit has been filed, whatever the likely outcome.", "an outflow is possible but not probable."],
    a: 1, e: "Recognize a provision when there is a present obligation, an outflow is probable, and the amount can be reliably estimated. If an outflow is only possible, disclose a contingent liability instead." },

  { ch: 9, q: "An unsecured bond is called a",
    o: ["serial bond.", "mortgage bond.", "debenture.", "term bond."],
    a: 2, e: "A debenture is backed only by the issuer's general credit, with no specific assets pledged. A mortgage bond is secured by property." },

  { ch: 9, q: "The Discount on Bonds Payable account",
    o: ["is an expense account.", "has a normal credit balance.", "is expensed at the bond's maturity.", "is a contra account to Bonds Payable."],
    a: 3, e: "Discount on Bonds Payable has a debit balance and is subtracted from Bonds Payable to get the carrying amount. It is amortized into interest expense over the bond's life." },

  { ch: 9, q: "The discount on a bond payable becomes",
    o: ["additional interest expense over the life of the bonds.", "a reduction of interest expense over the life of the bonds.", "a liability in the year the bonds are sold.", "additional interest expense in the year the bonds are sold."],
    a: 0, e: "The issuer receives less than face value but repays the full face value. The difference (the discount) is extra borrowing cost, spread over the life as additional interest expense." },

  { ch: 9, q: "A bond issue that matures in instalments over a period of time is called a",
    o: ["term bond.", "serial bond.", "callable bond.", "secured bond."],
    a: 1, e: "Serial bonds mature in instalments. Term bonds all mature on the same date." },

  { ch: 9, q: "For bonds issued at a discount, the carrying amount of Bonds Payable equals",
    o: ["Bonds Payable + Discount on Bonds Payable.", "Bonds Payable + Accrued Interest.", "Bonds Payable − Discount on Bonds Payable.", "Bonds Payable − Premium on Bonds Payable."],
    a: 2, e: "A discount is a contra liability, so carrying amount = Face value − Unamortized discount. It rises toward face value as the discount is amortized." },

  { ch: 9, q: "A company's bonds were issued at a discount and pay interest each May 1 and November 1. Its December 31 adjusting entry will include a",
    o: ["credit to Cash.", "debit to Interest Payable.", "credit to Interest Expense.", "credit to Discount on Bonds Payable."],
    a: 3, e: "The December 31 accrual for two months is: debit Interest Expense, credit Interest Payable, and credit Discount on Bonds Payable for the amortization. No cash is paid until May 1." },

  { ch: 9, q: "A $300,000 note payable is repaid at $60,000 per year. On the Balance Sheet, the $60,000 due within the next year is reported as",
    o: ["a current liability.", "a noncurrent liability.", "a contra asset.", "a reduction of cash."],
    a: 0, e: "The current portion of long-term debt (the amount due within one year) is classified as a current liability. The remaining $240,000 is noncurrent." },

  { ch: 9, q: "Bonds will be issued at a premium when",
    o: ["the stated (coupon) rate is lower than the market interest rate.", "the stated (coupon) rate is higher than the market interest rate.", "the stated rate equals the market rate.", "the issuing company has reported losses."],
    a: 1, e: "If the bond pays more interest than the market requires, investors pay more than face value for it, so it sells at a premium." },

  { ch: 9, q: "Amortizing a bond premium makes interest expense each period",
    o: ["greater than the cash interest paid.", "equal to the cash interest paid.", "less than the cash interest paid.", "zero."],
    a: 2, e: "The premium is a reduction of borrowing cost. Amortizing it lowers interest expense below the cash coupon paid." },

  { ch: 9, q: "Under IFRS 16, for most leases a lessee",
    o: ["expenses all lease payments as rent.", "records only a lease liability.", "discloses the lease in the notes only.", "recognizes a right-of-use asset and a lease liability."],
    a: 3, e: "IFRS 16 puts most leases on the Balance Sheet: a right-of-use asset (depreciated) and a lease liability (with interest expense)." },

  { ch: 9, q: "Cash received from customers before the company provides the service is reported as",
    o: ["a liability (unearned revenue).", "revenue.", "shareholders' equity.", "a contra asset."],
    a: 0, e: "The company owes the service (or a refund), so the cash creates a liability, unearned revenue. It becomes revenue when the service is performed." },

  { ch: 9, q: "A company is being sued. Its lawyers think a loss is possible but not probable. Under IAS 37, the company should",
    o: ["recognize a provision for the full claim.", "disclose a contingent liability in the notes without recognizing it.", "ignore the lawsuit entirely.", "record an expense now and reverse it later."],
    a: 1, e: "A possible (not probable) outflow is a contingent liability: disclose it in the notes, but don't recognize it. Only if the chance of loss is remote is no disclosure needed." },

  { ch: 9, q: "A retailer collects $5,000 of sales tax from customers. It should report this amount as",
    o: ["sales revenue.", "an operating expense.", "a current liability until it is paid to the government.", "an increase in shareholders' equity."],
    a: 2, e: "Sales tax is collected on behalf of the government, so the retailer owes it: Sales Tax Payable, a current liability." },

  { ch: 9, q: "Why can financing a project with bonds raise earnings per share compared with issuing new shares?",
    o: ["Dividends on shares are tax-deductible.", "Bonds never need to be repaid.", "Bondholders get voting rights.", "Interest is tax-deductible and no new shares are issued."],
    a: 3, e: "Debt adds interest expense (which lowers tax) but no new shares. If the project earns more than the after-tax interest cost, EPS rises. This is financial leverage." },

  { ch: 9, q: "Income tax withheld from employees' pay is, for the employer,",
    o: ["a current liability until paid to the government.", "an expense.", "revenue.", "an asset."],
    a: 0, e: "The employer withholds the tax on behalf of employees and owes it to the government, so it is a current liability. It is part of the employees' gross pay, not an extra expense." },

  // Situations
  { ch: 9,
    s: `<p>On January 1, Halcyon Ltd issued $800,000 of 6%, 10-year bonds for $743,151, a price that gives a market (effective) rate of 7%. Interest is paid semi-annually on July 1 and January 1. Halcyon uses the effective-interest method and rounds to the nearest dollar.</p>`,
    qs: [
      { q: "What interest expense does Halcyon record on July 1, the first semi-annual interest date?",
        o: ["$24,000", "$26,010", "$52,021", "$22,295"],
        a: 1, e: "Interest expense = Carrying amount × half the market rate = $743,151 × 3.5% = $26,010. The cash paid is $800,000 × 3% = $24,000." },
      { q: "How much discount amortization does Halcyon record on July 1?",
        o: ["$2,842", "$0", "$2,010", "$4,021"],
        a: 2, e: "Amortization = Interest expense − Cash interest = $26,010 − $24,000 = $2,010. ($2,842 would be straight-line, not effective-interest.)" }
    ] },

  { ch: 9,
    s: `<p>On January 1, Ivory Ltd issued $500,000 of 8%, 5-year bonds for $520,792, a price that gives a market (effective) rate of 7%. Interest is paid semi-annually on June 30 and December 31. Ivory uses the effective-interest method and rounds to the nearest dollar.</p>`,
    qs: [
      { q: "What is Ivory's total interest expense for the first year?",
        o: ["$40,000", "$36,455", "$43,606", "$36,394"],
        a: 3, e: "June 30: $520,792 × 3.5% = $18,228 (premium amortized $1,772; carrying amount $519,020). December 31: $519,020 × 3.5% = $18,166. Total = $36,394. Cash paid is $40,000." },
      { q: "What is the carrying amount of the bonds at December 31 of the first year?",
        o: ["$517,186", "$520,792", "$524,398", "$500,000"],
        a: 0, e: "Premium amortized: $1,772 (June 30) + $1,834 (December 31: $20,000 − $18,166) = $3,606. Carrying amount = $520,792 − $3,606 = $517,186, moving down toward face value." }
    ] },

  { ch: 9,
    s: `<p>On October 1, 20X6, Lumo Ltd borrowed $90,000 by signing a one-year, 8% note payable. Principal and interest are paid at maturity on September 30, 20X7. Lumo's year-end is December 31.</p>`,
    qs: [
      { q: "How much interest payable does Lumo report at December 31, 20X6?",
        o: ["$7,200", "$1,800", "$5,400", "$600"],
        a: 1, e: "Interest for October–December: $90,000 × 8% × 3/12 = $1,800, accrued as Interest Payable." },
      { q: "How much cash does Lumo pay at maturity on September 30, 20X7?",
        o: ["$90,000", "$91,800", "$97,200", "$95,400"],
        a: 2, e: "Principal $90,000 + a full year's interest ($90,000 × 8% = $7,200) = $97,200. Of the interest, $1,800 was 20X6 expense and $5,400 is 20X7 expense." }
    ] },

  { ch: 9,
    s: `<p>Mesa Ltd's payroll for March:</p>
        <table><tr><td>Gross salaries</td><td class="n">$50,000</td></tr>
        <tr><td>Employee income tax withheld</td><td class="n">8,000</td></tr>
        <tr><td>Employee social security withheld</td><td class="n">3,500</td></tr>
        <tr><td>Employer social security contribution</td><td class="n">3,500</td></tr>
        <tr><td>Other employer payroll taxes</td><td class="n">1,000</td></tr></table>`,
    qs: [
      { q: "What is the employees' net (take-home) pay?",
        o: ["$50,000", "$42,000", "$35,000", "$38,500"],
        a: 3, e: "Net pay = Gross pay − amounts withheld from employees = $50,000 − $8,000 − $3,500 = $38,500. Employer taxes are not deducted from employees' pay." },
      { q: "What is Mesa's total payroll expense for March?",
        o: ["$54,500", "$50,000", "$66,000", "$53,500"],
        a: 0, e: "Payroll expense = Gross salaries $50,000 + employer social security $3,500 + other employer payroll taxes $1,000 = $54,500. Amounts withheld from employees are already part of the gross salaries." }
    ] },

  { ch: 9,
    s: `<p>Norrland Ltd reports:</p>
        <table><tr><td>Total assets</td><td class="n">$2,000,000</td></tr>
        <tr><td>Total liabilities</td><td class="n">1,200,000</td></tr>
        <tr><td>Operating income (before interest and tax)</td><td class="n">360,000</td></tr>
        <tr><td>Interest expense</td><td class="n">60,000</td></tr></table>`,
    qs: [
      { q: "Norrland's debt ratio is",
        o: ["150%", "60%", "40%", "167%"],
        a: 1, e: "Debt ratio = Total liabilities / Total assets = $1,200,000 / $2,000,000 = 60%." },
      { q: "Norrland's times-interest-earned ratio is",
        o: ["5.0 times", "33.3 times", "6.0 times", "0.17 times"],
        a: 2, e: "Times-interest-earned = Operating income / Interest expense = $360,000 / $60,000 = 6.0 times." }
    ] },

  { ch: 9,
    s: `<p>Orrin Ltd has $400,000 of bonds payable outstanding with an unamortized discount of $12,000. It retires all the bonds early by buying them back at 101 (101% of face value).</p>`,
    qs: [
      { q: "What is the carrying amount of the bonds just before retirement?",
        o: ["$400,000", "$412,000", "$404,000", "$388,000"],
        a: 3, e: "Carrying amount = Face value − Unamortized discount = $400,000 − $12,000 = $388,000." },
      { q: "What is the result of the retirement?",
        o: ["A loss of $16,000", "A loss of $4,000", "A gain of $12,000", "A gain of $16,000"],
        a: 0, e: "Cash paid = $400,000 × 1.01 = $404,000. Paying $404,000 to settle a $388,000 liability gives a loss of $16,000." }
    ] },

  { ch: 9,
    s: `<p>On January 1, Pryor Ltd leases equipment for 3 years. It pays $10,000 at the end of each year. The discount rate is 6%; the present value factor for an ordinary annuity of 3 periods at 6% is 2.6730. Pryor applies IFRS 16.</p>`,
    qs: [
      { q: "What lease liability does Pryor recognize on January 1?",
        o: ["$30,000", "$26,730", "$10,000", "$28,200"],
        a: 1, e: "Lease liability = Present value of the payments = $10,000 × 2.6730 = $26,730. A right-of-use asset of the same amount is recognized." },
      { q: "What interest expense on the lease does Pryor record for year 1?",
        o: ["$1,800", "$600", "$1,604", "$10,000"],
        a: 2, e: "Interest = Opening lease liability × rate = $26,730 × 6% = $1,604 (rounded). The $10,000 payment covers $1,604 of interest and $8,396 of principal." }
    ] }
);
