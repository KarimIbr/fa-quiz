// Chapter 10: Shareholders' Equity
QUESTIONS.push(
  { ch: 10, q: "Kingsley Ltd is authorized to issue 100,000 ordinary shares of $10 par. It issues 40,000 shares at $16 per share. The journal entry should include",
    o: ["a credit to Ordinary Share Capital for $640,000.", "a credit to Ordinary Share Capital for $400,000.", "a debit to Share Premium for $240,000.", "a credit to Retained Earnings for $240,000."],
    a: 1, e: "Debit Cash $640,000; credit Ordinary Share Capital at par, 40,000 × $10 = $400,000; credit Share Premium (paid-in capital in excess of par) $240,000." },

  { ch: 10, q: "Linden Ltd bought treasury shares at $15 per share and later resold them at $24 per share. What amount should Linden report on its Income Statement for the resale?",
    o: ["A $9 gain per share", "A $24 gain per share", "$0", "A $15 gain per share"],
    a: 2, e: "A company cannot earn income by trading in its own shares. The $9 excess goes to share premium (equity), not the Income Statement." },

  { ch: 10, q: "Which item is reported in the shareholders' equity section of the Balance Sheet?",
    o: ["Discount on bonds payable", "Dividends payable", "Unearned revenue", "Treasury shares"],
    a: 3, e: "Treasury shares are a contra-equity item deducted in the equity section. A bond discount is a contra liability, and dividends payable and unearned revenue are liabilities." },

  { ch: 10, q: "The purchase of treasury shares",
    o: ["decreases total assets and decreases total shareholders' equity.", "has no effect on total assets, liabilities or shareholders' equity.", "increases one asset and decreases another asset.", "decreases total assets and increases total shareholders' equity."],
    a: 0, e: "The company pays cash (assets fall) to take back its own shares, and Treasury Shares (contra equity) reduce equity by the same amount." },

  { ch: 10, q: "When does a final cash dividend become a legal liability?",
    o: ["On the date of record", "On the date it is declared and approved", "On the date of payment", "Never, because it is paid in cash"],
    a: 1, e: "Once declared and approved, the dividend is an obligation: debit Retained Earnings, credit Dividends Payable. No entry is made on the date of record." },

  { ch: 10, q: "When do dividends increase shareholders' equity?",
    o: ["On the date of declaration", "On the date of record", "Never", "On the date of payment"],
    a: 2, e: "Dividends are distributions to owners. Cash dividends decrease equity, and share dividends leave total equity unchanged. They never increase it." },

  { ch: 10, q: "Maple Grove Ltd has 4,000 shares of 3%, $50 par cumulative preference shares and 200,000 ordinary shares outstanding. At the start of the year, preference dividends were two years in arrears. The board wants to pay $1.50 per ordinary share this year. What total dividend must it declare?",
    o: ["$306,000", "$312,000", "$300,000", "$318,000"],
    a: 3, e: "Annual preference dividend = 4,000 × $50 × 3% = $6,000. Pay 2 years in arrears + the current year = $18,000. Ordinary = 200,000 × $1.50 = $300,000. Total = $318,000." },

  { ch: 10, q: "Share dividends",
    o: ["have no effect on total shareholders' equity.", "reduce the company's total assets.", "increase the company's total liabilities.", "are distributions of cash to shareholders."],
    a: 0, e: "A share dividend moves an amount from Retained Earnings to share capital and share premium. Total equity does not change, and no assets leave the company." },

  { ch: 10, q: "What is the effect of a share dividend and of a stock split on total assets?",
    o: ["The share dividend decreases assets; the split has no effect.", "Neither affects total assets.", "Both decrease total assets.", "The split decreases assets; the share dividend has no effect."],
    a: 1, e: "Neither distributes any assets. Both only increase the number of shares outstanding." },

  { ch: 10, q: "A 3-for-1 stock split has the same effect on the number of shares outstanding as a",
    o: ["300% share dividend.", "33% share dividend.", "200% share dividend.", "100% share dividend."],
    a: 2, e: "3-for-1 turns each share into 3: 2 new shares for every 1 held, a 200% increase, the same as a 200% share dividend." },

  { ch: 10, q: "A company issues ordinary shares in exchange for land. The land should be recorded at",
    o: ["the par value of the shares issued.", "the seller's book value of the land.", "zero, because no cash was paid.", "its fair value."],
    a: 3, e: "Assets received for shares are recorded at fair value. Share capital is credited for the par value and share premium for the rest." },

  { ch: 10, q: "What entry is made on the date of record for a cash dividend?",
    o: ["No entry", "Debit Retained Earnings; credit Dividends Payable", "Debit Dividends Payable; credit Cash", "Debit Cash; credit Dividends Payable"],
    a: 0, e: "The date of record only sets who receives the dividend. The liability was recorded at declaration, and the cash entry comes on the payment date." },

  { ch: 10, q: "After a 2-for-1 stock split of $10 par ordinary shares, the company has",
    o: ["half as many shares, each with a $20 par value.", "twice as many shares, each with a $5 par value.", "twice as many shares, each still with a $10 par value.", "the same number of shares with a $20 par value."],
    a: 1, e: "A split increases the number of shares and lowers the par value per share in proportion. Total par value and total equity are unchanged." },

  { ch: 10, q: "A company has 1,000,000 shares authorized, 500,000 issued and 30,000 held as treasury shares. How many shares are outstanding?",
    o: ["500,000", "530,000", "470,000", "1,000,000"],
    a: 2, e: "Outstanding shares = Issued − Treasury = 500,000 − 30,000 = 470,000. Treasury shares are issued but no longer outstanding." },

  { ch: 10, q: "Retained earnings represents",
    o: ["the cash available to pay dividends.", "the amount shareholders paid in for their shares.", "the market value of the company's shares.", "cumulative net income minus cumulative dividends, kept in the business."],
    a: 3, e: "Retained earnings is equity earned through profitable operations and not paid out as dividends. It is not a pool of cash." },

  { ch: 10, q: "Preference shares usually have",
    o: ["priority over ordinary shares for dividends and for assets on liquidation.", "voting control of the company.", "guaranteed dividends that are a liability from the date of issue.", "no par value."],
    a: 0, e: "Preference shareholders are paid dividends before ordinary shareholders and are repaid first on liquidation. They usually have no vote, and dividends are a liability only once declared." },

  { ch: 10, q: "Issuing new ordinary shares for cash is reported on the Statement of Cash Flows as",
    o: ["an operating activity.", "a financing activity.", "an investing activity.", "a noncash activity."],
    a: 1, e: "Raising cash from owners (or lenders) is a financing activity." },

  { ch: 10, q: "Total shareholders' equity is $900,000, of which $150,000 belongs to preference shareholders. There are 60,000 ordinary shares outstanding. Book value per ordinary share is",
    o: ["$15.00", "$2.50", "$12.50", "$17.50"],
    a: 2, e: "Book value per ordinary share = (Total equity − Preference equity) / Ordinary shares outstanding = ($900,000 − $150,000) / 60,000 = $12.50." },

  { ch: 10, q: "The maximum number of shares a company is allowed to issue under its charter is its",
    o: ["issued shares.", "outstanding shares.", "treasury shares.", "authorized shares."],
    a: 3, e: "Authorized shares are the most the company may issue. Issued shares have been sold, outstanding shares are issued shares still held by shareholders, and treasury shares were bought back." },

  { ch: 10, q: "Dividends in arrears on cumulative preference shares are",
    o: ["disclosed in the notes, and are not a liability until declared.", "recorded as a current liability.", "recorded as an expense.", "added to retained earnings."],
    a: 0, e: "No dividend is owed until the board declares it, so arrears are not recorded. They are disclosed because they must be paid before any ordinary dividend." },

  // Situations
  { ch: 10,
    s: `<p>Delta Co. has the following account balances at June 30:</p>
        <table><tr><td>Dividends payable</td><td class="n">$9,000</td></tr>
        <tr><td>Preference shares, $100 par</td><td class="n">200,000</td></tr>
        <tr><td>Share premium, ordinary</td><td class="n">90,000</td></tr>
        <tr><td>Cash</td><td class="n">70,000</td></tr>
        <tr><td>Ordinary shares, $2 par</td><td class="n">480,000</td></tr>
        <tr><td>Retained earnings</td><td class="n">260,000</td></tr></table>`,
    qs: [
      { q: "How many ordinary shares has Delta issued?",
        o: ["240,000", "480,000", "285,000", "2,000"],
        a: 0, e: "Ordinary shares issued = Ordinary share capital / Par value = $480,000 / $2 = 240,000 shares. Share premium is not used." },
      { q: "Delta's total paid-in capital at June 30 is",
        o: ["$1,030,000", "$770,000", "$570,000", "$779,000"],
        a: 1, e: "Paid-in capital = Preference $200,000 + Ordinary $480,000 + Share premium $90,000 = $770,000. Retained earnings is earned, not paid-in; dividends payable is a liability." }
    ] },

  { ch: 10,
    s: `<p>Eastvale Ltd has the following balances at December 31:</p>
        <table><tr><td>Ordinary shares, $1 par</td><td class="n">$300,000</td></tr>
        <tr><td>Share premium, ordinary</td><td class="n">150,000</td></tr>
        <tr><td>Preference shares, $50 par</td><td class="n">100,000</td></tr>
        <tr><td>Retained earnings</td><td class="n">420,000</td></tr>
        <tr><td>Treasury shares, at cost</td><td class="n">25,000</td></tr>
        <tr><td>Dividends payable</td><td class="n">15,000</td></tr></table>`,
    qs: [
      { q: "Eastvale's total shareholders' equity is",
        o: ["$970,000", "$930,000", "$945,000", "$995,000"],
        a: 2, e: "$300,000 + $150,000 + $100,000 + $420,000 − $25,000 treasury shares = $945,000. Dividends payable is a liability, not equity." },
      { q: "If Eastvale then buys back another $20,000 of its own shares, total shareholders' equity becomes",
        o: ["$945,000", "$965,000", "$905,000", "$925,000"],
        a: 3, e: "Buying treasury shares reduces equity by their cost: $945,000 − $20,000 = $925,000." }
    ] },

  { ch: 10,
    s: `<p>Fairmont Ltd has 10,000 shares of 6%, $50 par cumulative preference shares and 200,000 ordinary shares outstanding. No dividends were paid last year. This year the board declares total dividends of $100,000.</p>`,
    qs: [
      { q: "How much of the $100,000 goes to the preference shareholders?",
        o: ["$60,000", "$30,000", "$100,000", "$50,000"],
        a: 0, e: "Annual preference dividend = 10,000 × $50 × 6% = $30,000. Cumulative, so last year's $30,000 in arrears is paid first, plus this year's $30,000 = $60,000." },
      { q: "How much goes to the ordinary shareholders?",
        o: ["$70,000", "$40,000", "$100,000", "$0"],
        a: 1, e: "Ordinary shareholders get what is left: $100,000 − $60,000 = $40,000 ($0.20 per share). $70,000 would be the answer if the preference shares were non-cumulative." }
    ] },

  { ch: 10,
    s: `<p>Granby Ltd has 100,000 ordinary shares of $1 par outstanding, trading at $12 per share. It declares and distributes a 10% share dividend, recorded at market value.</p>`,
    qs: [
      { q: "By how much does the share dividend reduce retained earnings?",
        o: ["$10,000", "$1,200,000", "$120,000", "$0"],
        a: 2, e: "New shares = 100,000 × 10% = 10,000. Recorded at market value: 10,000 × $12 = $120,000 out of retained earnings ($10,000 to share capital at par, $110,000 to share premium)." },
      { q: "What is the effect of the share dividend on Granby's total shareholders' equity?",
        o: ["It decreases by $120,000.", "It increases by $120,000.", "It decreases by $10,000.", "No change"],
        a: 3, e: "The $120,000 leaves retained earnings but is added to share capital and share premium. Total equity is unchanged, and no assets are distributed." }
    ] },

  { ch: 10,
    s: `<p>Holt Ltd buys back 5,000 of its own ordinary shares at $18 per share. Later it resells 2,000 of these treasury shares at $22 per share.</p>`,
    qs: [
      { q: "What is the effect of the buyback on Holt's total shareholders' equity?",
        o: ["It decreases by $90,000.", "It increases by $90,000.", "No effect", "It decreases by $36,000."],
        a: 0, e: "Treasury shares are recorded at cost, 5,000 × $18 = $90,000, as a deduction from equity. Cash and equity both fall by $90,000." },
      { q: "How does Holt report the $8,000 by which the resale price exceeds the cost of the 2,000 shares?",
        o: ["As a gain on the Income Statement", "As an increase in share premium (equity)", "As revenue", "As a reduction of operating expenses"],
        a: 1, e: "Resale for 2,000 × $22 = $44,000 against cost of 2,000 × $18 = $36,000. The $8,000 excess goes to share premium (paid-in capital from treasury share transactions), never to income." }
    ] },

  { ch: 10,
    s: `<p>Ivers Ltd reports for 20X7:</p>
        <table><tr><td>Net income</td><td class="n">$180,000</td></tr>
        <tr><td>Preference dividends</td><td class="n">20,000</td></tr>
        <tr><td>Average ordinary shareholders' equity</td><td class="n">1,000,000</td></tr>
        <tr><td>Total shareholders' equity at year-end</td><td class="n">1,300,000</td></tr>
        <tr><td>Preference equity at year-end</td><td class="n">300,000</td></tr>
        <tr><td>Ordinary shares outstanding</td><td class="n">50,000</td></tr></table>`,
    qs: [
      { q: "Ivers' return on ordinary shareholders' equity (ROE) is",
        o: ["18.0%", "13.8%", "16.0%", "12.3%"],
        a: 2, e: "ROE = (Net income − Preference dividends) / Average ordinary equity = ($180,000 − $20,000) / $1,000,000 = 16.0%." },
      { q: "Ivers' book value per ordinary share at year-end is",
        o: ["$26.00", "$3.20", "$6.00", "$20.00"],
        a: 3, e: "Book value per ordinary share = (Total equity − Preference equity) / Ordinary shares = ($1,300,000 − $300,000) / 50,000 = $20.00." }
    ] }
);
