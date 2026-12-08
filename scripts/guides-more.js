// More long-form guides, added to the list from guides.js by build.js. Same rules as guides.js:
// factual, plain language, no figures that change (tax rates, charges, scheme rates), and worked examples with stated assumptions.
// Every figure below was worked out with the same formulas the site's calculators use.
module.exports = [
  {
    slug: "home-loan-prepayment-reduce-emi-or-tenure",
    title: "Home Loan Prepayment: Should You Reduce the EMI or the Tenure?",
    desc: "A worked example on a ₹30 lakh home loan showing how much each prepayment choice saves, why timing matters, and when investing the money may be better.",
    calcs: ["loan-prepayment", "emi", "prepay-or-invest", "balance-transfer"],
    updated: "2026-12-07",
    sections: [
      { h: "The choice your lender gives you", p: [
        "When you make a prepayment on a home loan, the lender reduces your outstanding principal and then asks what you want to do with the saving. You can keep the EMI the same and finish the loan sooner, or keep the end date the same and pay a smaller EMI. Both reduce the interest you pay, but by very different amounts.",
        "This guide uses one example throughout: a loan of ₹30 lakh at 8.5% a year with 20 years left. Its EMI is about ₹26,035, and if you never prepay, you pay about ₹32.5 lakh in interest over the life of the loan."
      ] },
      { h: "Reducing the tenure saves far more", p: [
        "Say you prepay ₹2 lakh today. If you keep paying ₹26,035 a month, the loan now ends after about 17 years instead of 20, and you save about ₹7.6 lakh of interest.",
        "If you instead ask for a lower EMI over the same 20 years, the EMI falls to about ₹24,299, a saving of about ₹1,736 a month. Over the remaining term the interest saved is only about ₹2.2 lakh.",
        "The reason is simple. When you keep the EMI, the extra money you no longer owe in interest goes straight to principal each month, so the balance falls faster and faster. When you lower the EMI, you pay down the balance at the old pace and the saving stays small."
      ] },
      { h: "When a lower EMI is the right choice", p: [
        "A lower EMI is worth choosing if your monthly budget is under strain, for example after a job change, a new child or another loan. Cash flow problems can do more damage than a few lakh of extra interest. A smaller EMI also lowers your fixed commitments if you plan to apply for another loan soon. Outside those cases, keeping the EMI and cutting the tenure is usually the better deal."
      ] },
      { h: "Timing: why earlier prepayments save more", p: [
        "In a home loan, interest is charged on the outstanding balance, and the balance is highest at the start. A rupee repaid early stops attracting interest for more years. In our example, ₹2 lakh prepaid today saves about ₹7.6 lakh. The same ₹2 lakh prepaid after 5 years saves about ₹4.5 lakh, and after 10 years about ₹2.4 lakh.",
        "So if you have spare money and plan to prepay at some point, doing it sooner is worth more than waiting for a larger lump sum later."
      ] },
      { h: "Small, regular prepayments add up", p: [
        "You do not need a large bonus to make a difference. Paying an extra ₹5,000 a month on top of the EMI clears the example loan in about 13 years 8 months instead of 20 years and saves about ₹11.7 lakh of interest. Paying one extra EMI a year, for example from an annual bonus, ends the loan after about 16 years 9 months and saves about ₹6.2 lakh.",
        "Regular prepayments also build a habit, and they fit well with a salary that rises each year."
      ] },
      { h: "Prepay or invest?", p: [
        "Every rupee you prepay earns a guaranteed, risk-free return equal to your loan rate. Investing the same money in equity might earn more over a long period, but the return is not guaranteed, it arrives unevenly, and gains are taxed when you sell. Tax benefits on home loan interest, where you can claim them, also lower the effective cost of the loan and make prepaying slightly less attractive.",
        "A sensible approach is to first build an emergency fund, then clear any costly debt such as credit cards and personal loans, and only then decide between prepaying the home loan and investing. Many people split the difference and do some of both. The Prepay Loan or Invest Calculator compares the two for your own numbers."
      ] },
      { h: "Before you prepay", p: [
        "Check your loan agreement for prepayment rules. Floating-rate home loans taken by individuals generally have no prepayment charges, but fixed-rate loans and loans in a company's name may. Ask the lender to confirm whether the prepayment will reduce the tenure or the EMI, because some apply a default. After each prepayment, get a revised repayment schedule and check that the principal has fallen by the amount you paid.",
        "If your rate is well above what other lenders offer, a balance transfer may save more than a prepayment. The Home Loan Balance Transfer Calculator shows whether the switch is worth the fees."
      ] }
    ],
    faq: [
      ["Is it better to reduce EMI or tenure after a prepayment?", "Reducing the tenure saves much more interest. In a ₹30 lakh, 8.5%, 20-year loan, a ₹2 lakh prepayment saves about ₹7.6 lakh by cutting the tenure but only about ₹2.2 lakh by cutting the EMI. Choose a lower EMI only if you need the monthly cash."],
      ["When is the best time to prepay a home loan?", "As early as you can. Interest is charged on the outstanding balance, so money repaid in the first few years avoids interest for the longest time and saves the most."],
      ["Are there charges for prepaying a home loan?", "Floating-rate home loans taken by individuals generally carry no prepayment charges. Fixed-rate loans and some other loans may. Check your loan agreement or ask your lender."]
    ]
  },
  {
    slug: "how-much-emergency-fund-do-i-need",
    title: "How Much Emergency Fund Do You Need, and Where Should You Keep It?",
    desc: "How to size an emergency fund from your own expenses, why the right number differs from person to person, and the safe, easy-to-reach places to keep it.",
    calcs: ["emergency-fund", "fd", "term-insurance", "net-worth"],
    updated: "2026-12-07",
    sections: [
      { h: "What an emergency fund is for", p: [
        "An emergency fund is money set aside for things you cannot plan for: losing your job, a medical bill insurance does not fully cover, an urgent home or car repair, or travel at short notice for family. It is not for holidays, gadgets or a planned purchase, however welcome those would be.",
        "Its real job is to stop a bad month from turning into a bad decade. Without it, people break long-term investments at a loss, take a personal loan or run up a credit card at high interest. With it, the rest of your plan can stay on track."
      ] },
      { h: "Start from your essential monthly expenses", p: [
        "Size the fund from what you must spend each month, not from your salary. Add up rent or home loan EMI, other EMIs, groceries, utilities, school fees, insurance premiums, transport and medicines. Leave out spending you could stop for a few months, such as eating out and subscriptions.",
        "Then multiply by the number of months you want to cover. A common starting point is six months. If your essential spending is ₹50,000 a month, that is ₹3 lakh."
      ] },
      { h: "How many months is right for you", p: [
        "The right number of months depends on how likely you are to lose income and how long it might take to replace it."
      ], ul: [
        "Three to four months may be enough if you have a stable job, a second earner in the household and good health cover.",
        "Six months is a sensible default for most salaried people with a single income.",
        "Nine to twelve months suits the self-employed, freelancers, people in commission-based or cyclical work, and households with one earner supporting dependants or elderly parents.",
        "Add a separate buffer if you have a known risk, such as an older car or a family member with a health condition."
      ] },
      { h: "Where to keep it", p: [
        "An emergency fund has to be safe and quick to reach. Return comes last. Money you might need tomorrow should not be in shares or equity funds, where its value could be 20% lower in the very month you need it.",
        "A practical split is to keep about one month of expenses in your savings account for same-day needs, and the rest in places you can reach within a day or two: a sweep-in fixed deposit linked to your savings account, short FDs that you can break, or a liquid or overnight mutual fund. Keep it separate from your spending account so that it is not slowly used up."
      ] },
      { h: "Building it without stalling everything else", p: [
        "Few people can set aside six months of expenses at once. Treat it as a goal with a deadline. A monthly transfer into a recurring deposit or a liquid fund on salary day builds the fund steadily. Windfalls such as a bonus or a tax refund can close the gap faster.",
        "Until the fund reaches at least three months, it is usually wise to pause extra investing beyond your core SIPs and retirement contributions. Once it is complete, redirect that monthly amount to your long-term goals."
      ] },
      { h: "It works with insurance, not instead of it", p: [
        "An emergency fund covers short gaps. It cannot replace health insurance, which handles hospital bills that could run into lakhs, or term life insurance, which replaces your income for your family if you die. With good cover in place, the emergency fund can be smaller, because the largest risks are already handled. The Term Insurance Calculator helps you check your life cover."
      ] },
      { h: "Review it once a year", p: [
        "Your expenses grow with time and with life changes such as a new home, a child or a new loan. Recalculate the fund once a year, and top it up after you use it. The Emergency Fund Calculator does the arithmetic from your monthly expenses."
      ] }
    ],
    faq: [
      ["How many months of expenses should an emergency fund cover?", "Six months of essential expenses is a sensible default. Three to four months may be enough with a stable job and a second income; nine to twelve months suits the self-employed and single-income families with dependants."],
      ["Should I invest my emergency fund in equity mutual funds?", "No. Equity can fall sharply in the same period you need the money. Keep the fund in a savings account, sweep-in or short FDs, or a liquid or overnight fund."],
      ["Should I build an emergency fund or pay off debt first?", "Build a small fund of one or two months first, so a surprise does not push you into more debt. Then clear high-interest debt such as credit cards, and finish the full emergency fund after that."]
    ]
  },
  {
    slug: "how-inflation-affects-your-savings",
    title: "How Inflation Affects Your Savings, and How to Plan for It",
    desc: "What inflation does to money over 10 to 30 years, how to work out your real return after tax, and how to build inflation into goal and retirement plans.",
    calcs: ["inflation", "real-return", "goal-planner", "retirement"],
    updated: "2026-12-07",
    sections: [
      { h: "Inflation is a slow, steady tax on cash", p: [
        "Inflation is the rise in the prices of the things you buy. A little each year does not feel like much, but it compounds the same way returns do. At an assumed 6% a year, something that costs ₹1 lakh today will cost about ₹1.79 lakh in 10 years, ₹3.21 lakh in 20 years and ₹5.74 lakh in 30 years.",
        "Seen the other way round, ₹1 lakh kept as cash buys only about ₹55,800 worth of today's goods after 10 years, and about ₹17,400 worth after 30 years. The note in your wallet stays the same; what it can buy shrinks."
      ] },
      { h: "Your real return is what matters", p: [
        "The return that actually grows your buying power is the real return: what you earn after tax, minus inflation. The exact formula is (1 + return after tax) ÷ (1 + inflation) − 1.",
        "Take an FD paying 7% to someone in the 30% tax slab. After tax, the return is 4.9%. Against 6% inflation, the real return is about −1.0% a year. The balance grows in rupees but buys a little less every year. For someone who pays no tax on the interest, the same FD gives a real return of about +0.9%. The Real Return Calculator does this for any mix of rate, tax and inflation."
      ] },
      { h: "Personal inflation can be higher than the headline figure", p: [
        "The published inflation rate is an average across a large basket of goods. Your own costs may rise faster. Education and healthcare costs have often risen faster than general prices, and a growing family spends more on them. When you plan for a specific goal, use the inflation rate that fits that goal rather than a single figure for everything.",
        "For example, a course that costs ₹20 lakh today would cost about ₹43.2 lakh in 10 years and about ₹63.4 lakh in 15 years if its cost rises 8% a year."
      ] },
      { h: "Build inflation into every goal", p: [
        "A plan that targets today's price will fall short. Start with the goal's cost today, grow it at a suitable inflation rate to the year you need it, and plan to save that future figure.",
        "In the education example, saving for ₹20 lakh in 15 years at an assumed 12% return needs a SIP of about ₹4,000 a month. Saving for the inflation-adjusted ₹63.4 lakh needs about ₹12,600 a month, more than three times as much. Missing this step is one of the most common reasons plans fail. The Goal Planner does the calculation for you."
      ] },
      { h: "Inflation in retirement", p: [
        "Retirement is where inflation does the most damage, because it runs for decades while your income has stopped. Monthly expenses of ₹50,000 today become about ₹2.15 lakh a month in 25 years at 6% inflation, and they keep rising through retirement.",
        "That is why a retirement corpus has to be much larger than it first seems, and why withdrawals should be planned to rise each year. The Retirement Corpus Calculator and the Inflation-Adjusted SWP Calculator both allow for this."
      ] },
      { h: "Ways to stay ahead of inflation", ul: [
        "Keep only short-term needs and your emergency fund in cash, savings accounts and deposits.",
        "For goals more than five to seven years away, hold a share of growth assets such as equity funds, whose returns have historically tended to beat inflation over long periods, though not every year.",
        "Raise your SIPs as your income grows, so your savings keep pace with your rising costs.",
        "Look at returns after tax, since tax can turn a positive real return negative.",
        "Review your goal amounts every few years, because actual inflation may be higher or lower than you assumed."
      ] }
    ],
    faq: [
      ["What is real return?", "Real return is your return after tax and after inflation. It is worked out as (1 + return after tax) ÷ (1 + inflation) − 1, and it tells you how much your buying power actually grows."],
      ["What inflation rate should I assume for planning?", "Use a cautious figure for general expenses and a higher one for costs that tend to rise faster, such as education and healthcare. Try a few rates to see how sensitive your plan is."],
      ["Can a fixed deposit beat inflation?", "Before tax, an FD rate is often only slightly above inflation. After tax at a higher slab, the real return can be negative. FDs suit safety and short-term needs more than long-term growth."]
    ]
  }
];
