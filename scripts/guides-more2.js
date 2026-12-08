// A second set of long-form guides, added to the list by build.js. Same rules as guides.js:
// factual, plain language, no figures that change (tax rates, limits, scheme rates) stated as fact, and worked examples with stated assumptions.
// Every figure below was worked out with the same formulas the site's calculators use, at the calculators' default inputs unless stated.
module.exports = [
  {
    slug: "elss-vs-ppf-vs-nps",
    title: "ELSS vs PPF vs NPS: Which Tax-Saving Investment Suits You?",
    desc: "How ELSS funds, the Public Provident Fund and the National Pension System compare on returns, lock-in, risk and tax, with worked examples on ₹1.5 lakh a year.",
    calcs: ["ppf", "sip", "nps", "income-tax"],
    updated: "2026-12-08",
    sections: [
      { h: "Three very different products", p: [
        "ELSS, PPF and NPS are often discussed together because, under the old income tax regime, money put into them can be claimed as a deduction. Beyond that they have little in common. An ELSS (equity-linked savings scheme) is a mutual fund that invests mostly in shares. PPF is a government savings scheme that pays a fixed rate set every quarter. NPS is a retirement account that invests in a mix of shares, corporate bonds and government bonds that you choose.",
        "So the real question is not which one saves the most tax. It is which one fits the goal, the time you have and the risk you can live with. The tax deduction is a bonus on top."
      ] },
      { h: "A quick comparison", ul: [
        "Lock-in: ELSS has the shortest lock-in of the three, three years from each investment. PPF runs for 15 years, with partial withdrawals allowed after the first few years. NPS is locked until age 60, with limited early withdrawals for specific needs.",
        "Returns: ELSS returns depend on the stock market and can be high or negative in any year. PPF pays a declared rate that the government reviews each quarter. NPS returns depend on the mix you pick and the fund manager.",
        "Risk: ELSS carries full equity risk. PPF carries almost none, since it is backed by the government. NPS sits in between and you control how much goes to equity.",
        "Tax on the way out: under the rules at the time of writing, PPF interest and maturity are tax-free. ELSS gains are taxed as long-term capital gains on equity above a yearly exemption. NPS lets you withdraw most of the corpus tax-free at 60, but the pension from the annuity you must buy is taxed as income.",
        "Best suited to: ELSS for long-term growth with tax saving, PPF for safe long-term savings, NPS for retirement savings you will not touch."
      ] },
      { h: "Worked example: ₹1.5 lakh a year for 15 years", p: [
        "Say you put ₹1.5 lakh a year into PPF for 15 years. At the PPF calculator's default rate of 7.1%, you deposit ₹22.5 lakh and end with about ₹40.7 lakh, all of it tax-free under the current rules.",
        "Now put the same money into an ELSS fund as a monthly SIP of ₹12,500. If the fund earns 12% a year on average, the SIP grows to about ₹63.1 lakh. At 10% it is about ₹52.2 lakh, and at 8% about ₹43.5 lakh. Before any tax on the gains, ELSS comes out ahead in all three cases, but only clearly so if equity returns are well above the PPF rate.",
        "That is the trade-off. PPF gives you a known, safe and tax-free result. ELSS gives you a chance of a much larger corpus, but the result is not guaranteed, and a bad market in the last few years can take a big bite out of it."
      ] },
      { h: "Where NPS fits", p: [
        "NPS is built for one goal: retirement. Say you are 30 and put in ₹5,000 a month until 60. At an assumed 10% a year, the NPS calculator shows a corpus of about ₹1.14 crore from ₹18 lakh of contributions. With 20% of it used to buy an annuity at 6%, you could take out about ₹91 lakh as a lump sum and get a pension of about ₹11,400 a month.",
        "The long lock-in is a drawback if you might need the money, but for retirement it is a strength: it stops you from dipping into the account. NPS can also offer tax benefits that the other two do not, including on contributions your employer makes for you. Check which benefits apply under the tax regime you choose."
      ] },
      { h: "The new tax regime changes the picture", p: [
        "Under the new tax regime, which is the default for most people at the time of writing, deductions such as Section 80C are not available. If you are on the new regime, ELSS and PPF give you no tax saving on the way in, and you should judge them purely as investments. An ELSS is then just an equity fund with a lock-in, and an ordinary equity index fund may suit you better.",
        "If you are on the old regime, use the income tax calculator to see how much the deduction actually saves you. The saving is worth more at higher tax slabs."
      ] },
      { h: "How to choose", ul: [
        "If you need safety and a sure result, use PPF.",
        "If you have 7 years or more and can stay invested through falls, ELSS or another equity fund gives the best chance of growth.",
        "If the money is for retirement and you want it locked away, NPS is designed for that.",
        "Many people use more than one: PPF as the safe part, ELSS or equity funds for growth, and NPS for retirement.",
        "Do not invest in any of them only to save tax. A product that does not fit your goal can cost more than the tax it saves."
      ] }
    ],
    faq: [
      ["Which gives the highest return, ELSS, PPF or NPS?", "Over long periods ELSS has the highest expected return because it invests in shares, but it is not guaranteed. PPF pays a fixed declared rate. NPS returns depend on how much of your money is in equity."],
      ["Which has the shortest lock-in?", "ELSS, at three years from each investment. With a SIP, each instalment has its own three-year lock-in. PPF runs for 15 years and NPS until age 60."],
      ["Can I claim ELSS or PPF under the new tax regime?", "Not at the time of writing. Section 80C deductions are only available under the old regime. Check the current rules, or compare both regimes in the income tax calculator."]
    ]
  },
  {
    slug: "how-to-read-a-mutual-fund-factsheet",
    title: "How to Read a Mutual Fund Factsheet",
    desc: "A plain-language walk through every part of a mutual fund factsheet: NAV, expense ratio, returns, holdings, risk ratios, exit load and the extra numbers for debt funds.",
    calcs: ["direct-vs-regular", "exit-load", "cagr", "xirr"],
    updated: "2026-12-08",
    sections: [
      { h: "What a factsheet is", p: [
        "Every mutual fund house publishes a factsheet each month for each of its schemes. It is a short summary of what the fund holds, what it charges, how it has performed and how risky it is. You can find it on the fund house's website, usually as a PDF covering all its schemes.",
        "It is the quickest way to check whether a fund does what its name says and whether it is worth its cost. Here is what each part tells you."
      ] },
      { h: "The basics: NAV, AUM and plans", p: [
        "NAV (net asset value) is the price of one unit of the fund. A high or low NAV says nothing about whether a fund is good or cheap. A fund with an NAV of ₹500 is not more expensive than one at ₹20; it has simply been running longer or grown more.",
        "AUM (assets under management) is the total money in the fund. A very small fund can be costly to run, and a very large small-cap fund may find it harder to buy and sell the shares it wants. For most large-cap and index funds, size is not a concern.",
        "Most funds have a direct plan and a regular plan. They hold the same shares, but the regular plan pays a commission to a distributor, so it charges more."
      ] },
      { h: "Expense ratio: the cost you pay every year", p: [
        "The expense ratio is the fund's yearly charge, taken as a percentage of your money. You never see a bill; it is taken out daily before the NAV is calculated. Because it is charged every year on your whole balance, a small difference adds up.",
        "The direct vs regular calculator shows how much. With a ₹10,000 monthly SIP for 20 years at 12% before costs, a direct plan charging 0.5% grows to about ₹93.4 lakh. A regular plan charging 1.5% grows to about ₹81.8 lakh. A 1% difference in cost takes away about ₹11.6 lakh, or about 12.5% of the final corpus."
      ] },
      { h: "Returns: read them the right way", p: [
        "Factsheets show returns over periods such as 1, 3, 5 and 10 years and since launch. Returns over one year are usually shown as CAGR, the average yearly growth rate. Do not confuse this with absolute return: a fund that grows from ₹1 lakh to ₹1.5 lakh has an absolute return of 50%, which is about 10.7% a year over 4 years but about 22.5% a year over 2 years.",
        "Always compare a fund's return with its benchmark, which is shown next to it. A large-cap fund should be judged against a large-cap index, not against a small-cap fund. Look at several periods, not just the best one, and remember that past returns do not promise future ones.",
        "Factsheet returns usually assume a single lump sum. If you invested through a SIP, your own return is better measured with XIRR, which accounts for each instalment's date."
      ] },
      { h: "Portfolio: what the fund actually owns", p: [
        "The factsheet lists the top holdings, the share of the fund in each sector and, for many funds, the split between large, mid and small companies. Check that these match the fund's category. A fund sold as a large-cap fund should be mostly in large companies.",
        "Look at how concentrated it is. If the top 10 holdings make up most of the fund, its results will depend heavily on a few companies. If you hold several funds, compare their top holdings: owning three funds that all hold the same shares gives you less variety than it seems.",
        "Portfolio turnover shows how often the manager buys and sells. High turnover means more trading costs, which are not included in the expense ratio."
      ] },
      { h: "Risk ratios in plain words", ul: [
        "Standard deviation: how much the fund's returns swing around their average. Higher means a bumpier ride.",
        "Beta: how much the fund moves compared with its benchmark. A beta of 1 moves in line with it, above 1 swings more, below 1 swings less.",
        "Sharpe ratio: how much return the fund earned for each unit of risk it took. Higher is better when comparing funds in the same category.",
        "Riskometer: a label from low to very high that every fund must show. It is a quick guide to how risky the fund is, not to how much it will earn."
      ] },
      { h: "Exit load and other charges", p: [
        "Many funds charge an exit load if you sell within a set period, often a year. It is a percentage of the amount you take out. Say you redeem 1,000 units bought at ₹70 when the NAV is ₹85. The value is ₹85,000, and a 1% exit load takes ₹850, leaving you ₹84,150. That is about 5.7% of your gain, so it is worth waiting until the exit-load period ends if you can."
      ] },
      { h: "Extra numbers for debt funds", ul: [
        "Yield to maturity (YTM): roughly what the fund's bonds would earn if held until they mature, before expenses. It is a guide to likely returns, not a promise.",
        "Modified duration: how sensitive the fund is to interest rate changes. A duration of 5 means a 1% rise in rates would cut the NAV by about 5%, and a fall would raise it by about as much.",
        "Average maturity: how long, on average, until the fund's bonds are repaid. Longer usually means more interest rate risk.",
        "Credit rating split: how much is in government securities and AAA bonds versus lower-rated bonds. Lower ratings pay more but carry more risk of default."
      ] }
    ],
    faq: [
      ["Is a fund with a lower NAV cheaper?", "No. The NAV is just the price of one unit. The number of units you get adjusts to the NAV, so ₹10,000 buys the same value of the fund whatever its NAV is."],
      ["What is a good expense ratio?", "Lower is better, all else equal. Index funds and direct plans are usually much cheaper than actively managed regular plans. Compare funds within the same category, since equity funds generally cost more than debt or index funds."],
      ["Where do I find a fund's factsheet?", "On the fund house's website, usually under downloads or factsheets. It is updated every month."]
    ]
  },
  {
    slug: "first-time-home-buyer-checklist",
    title: "First-Time Home Buyer Checklist: Money, Loan and Paperwork",
    desc: "A step-by-step checklist for buying your first home in India: working out what you can afford, getting the loan right, the costs people forget, and the documents to check.",
    calcs: ["home-affordability", "loan-eligibility", "emi", "rent-vs-buy"],
    updated: "2026-12-08",
    sections: [
      { h: "Step 1: Work out what you can afford", p: [
        "Start with your own numbers, not with the price of homes you like. The home affordability calculator looks at three limits: how big an EMI your income supports, how much the lender will lend against the price, and how much cash you have for the down payment and buying costs.",
        "With a net income of ₹1.5 lakh a month, no other EMIs and ₹20 lakh saved, the calculator's defaults show you can afford a home of about ₹74 lakh. Your income would support a much larger loan, about ₹86 lakh, but your savings set the limit: about ₹14.8 lakh goes on the down payment and about ₹5.2 lakh on stamp duty and registration, assuming buying costs of 7% (this varies by state).",
        "For most first-time buyers, the down payment and costs, not the EMI, decide the budget. Saving more before you buy widens your choices more than a higher salary does."
      ] },
      { h: "Step 2: Check your loan eligibility", p: [
        "Lenders usually cap your total EMIs at a share of your net income. The loan eligibility calculator assumes 50%. With ₹1 lakh a month of income and an existing ₹10,000 EMI, the largest loan at 8.5% over 20 years is about ₹46.1 lakh. With no existing EMI it is about ₹57.6 lakh.",
        "So clear small loans such as a car loan or a personal loan before you apply. It raises the loan you qualify for, and a good credit score can also get you a better rate."
      ] },
      { h: "Step 3: Choose the tenure with your eyes open", p: [
        "On a ₹30 lakh loan at 8.5%, the EMI is about ₹29,500 over 15 years, ₹26,000 over 20 years and ₹23,100 over 30 years. The longer tenure lowers the EMI by a few thousand rupees but raises the total interest sharply, from about ₹23.2 lakh over 15 years to about ₹53 lakh over 30 years.",
        "A common approach is to take a longer tenure for a comfortable EMI and then prepay whenever you can. Floating-rate home loans for individuals generally have no prepayment charges."
      ] },
      { h: "Step 4: Count the costs people forget", ul: [
        "Stamp duty and registration, which vary by state and sometimes by the buyer's gender.",
        "GST on under-construction property. Ready-to-move homes with a completion certificate do not attract it.",
        "Loan processing fees, legal and valuation charges.",
        "Brokerage, if you use a broker.",
        "Society transfer charges, maintenance deposits and advance maintenance.",
        "Interiors, furniture, appliances and moving costs, which can add a lot to a new home.",
        "Home insurance, and property tax every year."
      ] },
      { h: "Step 5: Check the property and the paperwork", ul: [
        "RERA registration: for most new projects, check the project on your state's RERA website, including the approved plan and promised completion date.",
        "Clear title: a lawyer should check the chain of ownership and confirm the land is free of disputes and loans.",
        "Approvals: building plan approval, commencement certificate and, for a ready home, the occupancy or completion certificate.",
        "Encumbrance certificate: shows whether there are any loans or claims against the property.",
        "Carpet area: compare prices on carpet area, the usable floor area, not on super built-up area.",
        "For resale homes: the previous sale deeds, paid-up property tax and society dues, and a no-objection certificate from the society.",
        "The builder's record: visit their earlier projects and check whether they were delivered on time."
      ] },
      { h: "Step 6: Keep a safety buffer", p: [
        "Do not empty your savings to buy. Keep an emergency fund of several months of expenses, including the new EMI, after you pay the down payment and costs. Buy a term insurance policy large enough to repay the loan if you were to die, so your family keeps the home. A home loan is a 15- to 30-year commitment, and a job loss or a rate rise in the first few years is the time you will most need that buffer."
      ] },
      { h: "Is buying better than renting?", p: [
        "Not always, in money terms. The rent vs buy calculator compares buying an ₹80 lakh home with renting a similar one for ₹25,000 a month and investing the difference at 10% a year. After 20 years the renter ends about ₹99 lakh ahead, because the rent is low compared with the home price. When rent is higher compared with the price, the result swings towards buying.",
        "But a home is also about stability, not having to move, and the freedom to make it your own. Those are good reasons to buy, as long as the numbers in the steps above work for you."
      ] }
    ],
    faq: [
      ["How much down payment do I need for a home loan?", "Lenders lend only part of the price, with the share capped by RBI rules that depend on the loan size, so you pay the rest yourself. On top of that, you need cash for stamp duty, registration and other costs, which are usually not covered by the loan."],
      ["Should I take a longer home loan tenure?", "A longer tenure lowers the EMI but greatly raises the total interest. Many people take a longer tenure for safety and then prepay when they can, which cuts the interest."],
      ["What documents should I check before buying a flat?", "RERA registration, the title and previous sale deeds, building approvals, the occupancy or completion certificate for a ready home, and an encumbrance certificate. Have a lawyer review them."]
    ]
  },
  {
    slug: "how-to-pay-off-multiple-loans-avalanche-vs-snowball",
    title: "How to Pay Off Multiple Loans: Avalanche vs Snowball",
    desc: "Two proven ways to clear several loans and credit card balances, a worked example showing how much each saves, and how to stay on track until you are debt-free.",
    calcs: ["debt-payoff", "credit-card-interest", "loan-prepayment", "emergency-fund"],
    updated: "2026-12-08",
    sections: [
      { h: "Why you need a plan", p: [
        "When you have several debts, such as a credit card, a personal loan and a car loan, it is easy to pay the minimum on each and hope they shrink. They do, but slowly, and the most expensive debt keeps charging interest the whole time. A plan that puts every spare rupee to work on one debt at a time clears all of them sooner and costs much less.",
        "There are two popular plans. Both start the same way: pay at least the minimum on every debt, always, and put all the extra money you can find towards one target debt. They differ in which debt you target first."
      ] },
      { h: "The avalanche method: highest rate first", p: [
        "With the avalanche method you target the debt with the highest interest rate. When it is cleared, you add its whole payment to the next-highest rate, and so on. Because the costliest debt goes first, this method always pays the least interest. It is the right choice in pure money terms."
      ] },
      { h: "The snowball method: smallest balance first", p: [
        "With the snowball method you target the smallest balance, whatever its rate. You clear it quickly, then roll its payment into the next smallest. Each cleared debt is a win you can see, and that motivation helps many people stick with the plan. It usually costs a little more interest than the avalanche."
      ] },
      { h: "Worked example: three debts", p: [
        "Take the debt payoff calculator's default case: a ₹60,000 loan at 12% with a ₹3,000 minimum, a ₹2 lakh credit card balance at 36% with an ₹8,000 minimum, and a ₹5 lakh loan at 9% with a ₹12,000 minimum. That is ₹23,000 a month in minimums, and you can pay ₹5,000 extra.",
        "Paying only the minimums, you are debt-free in about 4 years 3 months and pay about ₹2.84 lakh in interest. The avalanche method, which targets the card first, clears everything in about 2 years 9 months with about ₹1.60 lakh of interest. The snowball method, which targets the ₹60,000 loan first, takes about 2 years 10 months and costs about ₹1.74 lakh.",
        "So either plan saves well over ₹1 lakh compared with paying the minimums. The avalanche saves about ₹14,000 more than the snowball here. Raise the extra payment to ₹10,000 and the avalanche finishes in about 2 years 3 months with about ₹1.21 lakh of interest."
      ] },
      { h: "Which one should you pick?", p: [
        "If a high-rate debt such as a credit card is in the mix, the avalanche usually saves a meaningful amount, so start there. If your debts have similar rates, or you have tried before and lost heart, the snowball's quick wins may be worth the small extra cost. The best plan is the one you will actually follow to the end."
      ] },
      { h: "Deal with credit card debt first", p: [
        "Credit card interest is among the most expensive debt there is. At the credit card calculator's default of 3.5% a month plus GST, the yearly rate is about 51%. A ₹50,000 balance paid off with only the minimum due takes about 23 years and costs about ₹1.81 lakh in interest and GST. Paying a fixed ₹5,000 a month clears it in about 1 year 2 months for about ₹15,800.",
        "If you can, move a large card balance to a cheaper loan, such as a personal loan or a loan against a fixed deposit. Then stop using the card for new spending until the balance is cleared."
      ] },
      { h: "Ways to find extra money each month", ul: [
        "Put any bonus, tax refund or gift towards the target debt.",
        "Cancel subscriptions and memberships you rarely use.",
        "Sell things you no longer need.",
        "Pause new investments for a few months if your debt costs more than they are likely to earn, but keep your emergency fund and insurance.",
        "When a debt is cleared, keep paying the same total amount and send the freed-up money to the next debt."
      ] },
      { h: "Stay out of debt once you are free", p: [
        "Build an emergency fund as you go, even a small one, so a surprise bill does not push you back onto the card. Once your debts are cleared, redirect the money you were paying towards savings and investments. The habit of paying a fixed amount every month is the same habit that builds wealth."
      ] }
    ],
    faq: [
      ["What is the difference between the avalanche and snowball methods?", "Both pay the minimum on every debt and put extra money on one target. The avalanche targets the highest interest rate first and saves the most interest. The snowball targets the smallest balance first and gives quicker wins."],
      ["Which debt should I pay off first?", "In money terms, the one with the highest interest rate, which is usually a credit card or a personal loan. Never miss a minimum payment on any debt while you do."],
      ["Should I invest or pay off debt?", "If a debt costs more than your investments can reasonably earn after tax, such as a credit card, paying it off is the better return. Low-rate debt like a home loan is often fine to keep while you invest, but keep an emergency fund either way."]
    ]
  }
];
