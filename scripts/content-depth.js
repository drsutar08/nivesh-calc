// Deeper sections for the most-used calculators, merged into their content entries by build.js as "more".
// Each section is { h: heading, p: [paragraphs], ul: [optional bullet points] }.
// Every figure here was worked out with the same formula the calculator uses, with the assumptions stated in the text.
// Keep it factual and avoid figures that change (tax rates, charges, scheme rates), except as clearly labelled assumptions.
module.exports = {
  sip: [
    { h: "What ₹10,000 a month can grow to", p: [
      "At an assumed 12% a year, a ₹10,000 monthly SIP grows to about ₹8.3 lakh in 5 years, ₹23.2 lakh in 10 years, ₹50.5 lakh in 15 years, ₹99.9 lakh in 20 years and ₹3.53 crore in 30 years. You put in ₹1.2 lakh a year in every case, so the extra comes entirely from time.",
      "Look at the jump from 15 to 20 years: five more years of the same instalment almost doubles the final value. That is compounding at work. In the last few years of a long SIP, the growth on your existing balance each year is often larger than everything you invest that year."
    ] },
    { h: "How much the assumed return changes the answer", p: [
      "Over 15 years, the same ₹10,000 a month grows to about ₹34.8 lakh at 8%, ₹41.8 lakh at 10% and ₹50.5 lakh at 12%. A difference of four percentage points in the return changes the outcome by about ₹15.6 lakh, which is close to the ₹18 lakh you invested.",
      "So the return you type in matters more than any other input. Equity fund returns are not fixed and they vary a lot from year to year. Planning with a lower figure, and treating anything above it as a bonus, is safer than planning around the best case."
    ] },
    { h: "Common mistakes when using a SIP calculator", ul: [
      "Using a past best-year return as the expected return for the whole period.",
      "Ignoring inflation. ₹50 lakh in 15 years will buy far less than ₹50 lakh today. Use the Inflation Calculator to see what the result is worth in today's money.",
      "Forgetting the expense ratio. A fund's published returns are after its costs, but if you assume a market index return, subtract the fund's expense ratio.",
      "Stopping the SIP during a market fall. Units bought when prices are low are what lift your long-term return, so pausing at those times usually hurts.",
      "Forgetting tax. Gains on equity funds are taxed when you redeem, so the amount you keep will be lower than the figure shown."
    ] },
    { h: "Raising the SIP versus waiting longer", p: [
      "Doubling the instalment to ₹20,000 for 15 years gives about ₹1.01 crore. Keeping ₹10,000 but running it for 20 years gives about ₹99.9 lakh. The two results are almost the same, but the first route needs ₹36 lakh of your own money and the second only ₹24 lakh. Time is the cheaper lever, which is why starting early matters so much.",
      "If you cannot start with a large amount, a step-up SIP that rises with your salary is a practical middle path. The Step-up SIP Calculator shows the effect."
    ] }
  ],
  "stepup-sip": [
    { h: "Flat SIP versus step-up SIP: a 20-year example", p: [
      "Assume you start with ₹10,000 a month and earn 12% a year for 20 years. A flat SIP grows to about ₹99.9 lakh from ₹24 lakh invested. Raising the SIP by 5% every year gives about ₹1.37 crore from ₹39.7 lakh invested. Raising it by 10% every year gives about ₹1.99 crore from ₹68.7 lakh invested.",
      "With a 10% step-up, your SIP in the final year is about ₹61,000 a month. That sounds large today, but it is roughly what a salary that grows 10% a year can support twenty years from now."
    ] },
    { h: "How to pick a step-up rate", p: [
      "A step-up rate works best when it follows your income. If your salary rises by about 8% a year, a step-up of 5% to 8% keeps your SIP at a steady share of your pay. A step-up higher than your income growth will squeeze your budget in later years."
    ], ul: [
      "Tie the increase to your yearly appraisal, so the extra money is invested before you get used to spending it.",
      "Many fund houses let you set an automatic top-up, either a fixed amount or a percentage, when you register the SIP.",
      "If a year is tight, you can skip a step-up without stopping the SIP. The result will still be better than a flat SIP."
    ] }
  ],
  lumpsum: [
    { h: "How time changes a lump sum", p: [
      "₹5 lakh invested at an assumed 11% a year grows to about ₹8.4 lakh in 5 years, ₹14.2 lakh in 10 years, ₹40.3 lakh in 20 years and ₹1.14 crore in 30 years. Each extra decade multiplies the money by about 2.8 times, so the third decade adds far more rupees than the first.",
      "At 8%, the same ₹5 lakh grows to about ₹10.8 lakh in 10 years and ₹23.3 lakh in 20 years. Over 20 years, the three-point gap in return is worth about ₹17 lakh."
    ] },
    { h: "Lump sum or spread it out?", p: [
      "If markets rise over time, money invested earlier has more time to grow, so a lump sum tends to finish ahead. The risk is timing: if the market falls soon after you invest, the whole amount takes the hit. Spreading the amount over a few months through an STP or SIP lowers that risk, at the cost of some of the money sitting in a low-return fund while it waits.",
      "For a large one-time amount, such as a bonus or a maturity payout, many investors park it in a liquid fund and move it into equity over 6 to 12 months. The STP Calculator and the SIP vs Lumpsum Calculator let you compare the two paths."
    ] },
    { h: "Things the result does not include", ul: [
      "Tax on gains when you sell, which depends on the type of fund and how long you held it.",
      "Exit loads if you redeem within the fund's exit-load period.",
      "Year-to-year swings. The calculator assumes the same return every year; real returns arrive unevenly."
    ] }
  ],
  swp: [
    { h: "How long does a corpus last?", p: [
      "Take a corpus of ₹25 lakh earning an assumed 8% a year. Withdrawing ₹15,000 a month, the balance keeps growing and stands at about ₹49.8 lakh after 30 years, because the withdrawals are smaller than the monthly growth. At ₹20,000 a month, the money runs out after about 22 years 6 months. At ₹25,000 it lasts about 13 years 10 months, at ₹30,000 about 10 years 3 months, and at ₹40,000 only about 6 years 10 months.",
      "The pattern is not linear. Doubling the withdrawal from ₹20,000 to ₹40,000 cuts the life of the corpus by more than two thirds, because larger withdrawals eat into the principal that was producing the growth."
    ] },
    { h: "A rule of thumb for a safe withdrawal", p: [
      "If your yearly withdrawal is below the yearly return on the corpus, the corpus does not shrink. At 8% on ₹25 lakh, that is ₹2 lakh a year, or about ₹16,700 a month. Above that, you are drawing down the principal and the clock starts running.",
      "This calculator uses a fixed withdrawal. In real life your expenses rise with inflation, so a withdrawal that looks safe today becomes too small later. The Inflation-Adjusted SWP Calculator raises the withdrawal every year and gives a more realistic picture for retirement."
    ] },
    { h: "Why an SWP can be tax-efficient", p: [
      "Each SWP withdrawal is a redemption of units. Only the gain part of each redemption is taxed, not the whole amount withdrawn. In the early years most of each withdrawal is your own capital coming back, so the taxable gain is small. This is one reason an SWP from a mutual fund is often compared with interest from an FD, where the whole interest is taxed every year."
    ] }
  ],
  emi: [
    { h: "How tenure changes your EMI and total interest", p: [
      "For a loan of ₹30 lakh at 8.5% a year, the EMI is about ₹37,196 over 10 years, ₹29,542 over 15 years, ₹26,035 over 20 years, ₹24,157 over 25 years and ₹23,067 over 30 years. The total interest over those tenures is about ₹14.6 lakh, ₹23.2 lakh, ₹32.5 lakh, ₹42.5 lakh and ₹53.0 lakh.",
      "Going from 20 to 30 years lowers the EMI by only about ₹3,000 a month but adds more than ₹20 lakh of interest. A longer tenure makes the loan easier to carry each month and much more expensive overall."
    ] },
    { h: "How the interest rate changes the cost", p: [
      "For the same ₹30 lakh over 20 years, the EMI is about ₹25,093 at 8%, ₹26,035 at 8.5%, ₹26,992 at 9% and ₹27,964 at 9.5%. Each half-point adds about ₹1,000 to the EMI and about ₹2.3 lakh to the total interest. That is why it is worth comparing lenders and checking whether a balance transfer would lower your rate."
    ] },
    { h: "Why most of your early EMIs go to interest", p: [
      "In the first year of the ₹30 lakh, 8.5%, 20-year loan, you pay about ₹3.12 lakh in EMIs. Of that, about ₹2.53 lakh is interest and only about ₹60,000 reduces the loan. Interest is charged on the outstanding balance, and the balance is highest at the start.",
      "This is also why prepayments made early in the loan save the most. A rupee of principal repaid in year two stops attracting interest for the remaining eighteen years. The Home Loan Prepayment Calculator shows the saving."
    ] },
    { h: "Before you take the loan", ul: [
      "Keep total EMIs, including this one, to a share of take-home pay you can carry even if your income dips for a few months. Many lenders look for 40% to 50% as a ceiling; a lower figure leaves more room.",
      "Ask whether the rate is fixed or floating. A floating-rate EMI or tenure will change when the lender's benchmark rate changes.",
      "Add processing fees, insurance and other charges to the cost. They are not part of the EMI formula.",
      "Check the prepayment and foreclosure rules before you sign."
    ] }
  ],
  "loan-prepayment": [
    { h: "Reduce the EMI or reduce the tenure?", p: [
      "When you prepay, most lenders ask whether you want a lower EMI or a shorter loan. The difference is large. On a ₹30 lakh loan at 8.5% with 20 years left, a ₹2 lakh prepayment that keeps the EMI the same shortens the loan to 17 years and saves about ₹7.6 lakh of interest. The same ₹2 lakh used to lower the EMI, keeping 20 years, drops the EMI from about ₹26,035 to ₹24,299 and saves only about ₹2.2 lakh.",
      "Keeping the EMI and cutting the tenure saves more because the full EMI keeps attacking a smaller balance. Choose a lower EMI only if you need the monthly cash flow."
    ] },
    { h: "Prepay or invest the money instead?", p: [
      "Prepaying a loan earns you a guaranteed return equal to its interest rate, with no risk and no tax on the saving. Investing could earn more, but the return is not guaranteed and is usually taxed. If your loan rate is high, or you value being debt-free, prepaying makes sense. If the rate is low and you have a long horizon, investing may come out ahead. The Prepay Loan or Invest Calculator compares the two.",
      "Before prepaying, keep an emergency fund in place. Money paid into a home loan is hard to get back if you suddenly need it."
    ] },
    { h: "Practical points", ul: [
      "Prepay early. The same amount saves more interest in year two than in year twelve, because more years of interest are avoided.",
      "Small, regular extra payments add up. An extra ₹5,000 a month is entered in the calculator above as a separate field so you can see its effect.",
      "Floating-rate home loans taken by individuals usually have no prepayment penalty, but check your loan agreement.",
      "Ask the lender for a revised repayment schedule after every prepayment, and check it."
    ] }
  ],
  fd: [
    { h: "How compounding frequency changes an FD", p: [
      "₹5 lakh at 7% for 5 years grows to about ₹7,01,276 if interest is compounded yearly, ₹7,07,389 if compounded quarterly and ₹7,08,813 if compounded monthly. Quarterly compounding, which most banks use, gives an effective yield of about 7.19% a year on a 7% FD.",
      "If you choose a payout FD instead, where interest is paid to you every quarter or month, you receive ₹1.75 lakh of interest over the five years and the deposit does not compound. That suits someone living on the interest; a cumulative FD suits someone saving for later."
    ] },
    { h: "Why the after-tax figure matters", p: [
      "FD interest is added to your income and taxed at your slab rate, and it is taxed each year as it accrues, even in a cumulative FD where you receive nothing until maturity. Banks also deduct TDS on interest above a threshold. That is why the calculator shows the maturity amount both before and after tax: at a high slab, a large part of the interest goes in tax.",
      "To compare an FD with other options fairly, compare their after-tax returns, and then compare those with inflation using the Real Return Calculator."
    ] },
    { h: "Ways to use FDs well", ul: [
      "Laddering: split a large sum into several FDs that mature a year apart. You keep some money becoming available every year and you are not locked into a single rate.",
      "Breaking an FD early usually costs a penalty on the rate. The FD Premature Withdrawal Calculator shows what you would receive.",
      "If you need money for a short time, a loan against your FD may cost less than breaking it. Compare with the Loan Against FD Calculator.",
      "Deposits in a bank are insured by DICGC up to a limit per depositor per bank, so very large sums are safer spread across banks."
    ] }
  ],
  rd: [
    { h: "A worked example", p: [
      "₹10,000 a month at an assumed 6.5% a year grows to about ₹3,98,244 after 3 years and about ₹7,09,908 after 5 years. Over 5 years you deposit ₹6 lakh, so the interest is about ₹1.1 lakh.",
      "The interest is lower than an FD of ₹6 lakh at the same rate would earn, because each RD instalment is only in the account for part of the term. The first instalment earns interest for 60 months and the last for one."
    ] },
    { h: "When an RD makes sense", p: [
      "An RD is a simple way to build a known amount by a known date from monthly income, such as a fund for a holiday, a gadget or an insurance premium due next year. The rate is fixed at the start, so the maturity value is certain.",
      "For goals more than five years away, an RD's fixed rate usually struggles to stay ahead of inflation after tax. For those, compare with a SIP using the SIP Calculator, keeping in mind that SIP returns are not guaranteed."
    ] },
    { h: "Points to check", ul: [
      "Interest is taxed at your slab rate, the same as an FD.",
      "Missing an instalment can attract a small penalty, and missing several can lead to the account being closed.",
      "Post office and bank RDs have different rules and rates; check the scheme before you open one."
    ] }
  ],
  ppf: [
    { h: "Why the extensions are where PPF shines", p: [
      "Depositing ₹1.5 lakh every year at an assumed 7.1% builds about ₹40.7 lakh after 15 years. If you extend the account and keep depositing, it reaches about ₹66.6 lakh after 20 years and about ₹1.03 crore after 25 years. The last ten years add more than the first fifteen.",
      "The rate is set by the government every quarter and can change, so treat these figures as an illustration of how the account grows, not a forecast."
    ] },
    { h: "Getting the most from PPF", ul: [
      "Deposit before the 5th of the month. Interest for each month is worked out on the lowest balance between the 5th and the end of the month, so a deposit on the 6th earns nothing for that month.",
      "A single deposit before 5 April earns interest for the whole financial year, which gives the highest maturity value.",
      "A minimum yearly deposit keeps the account active. If you miss it, the account becomes discontinued and has to be revived with a small penalty.",
      "After 15 years you can extend in blocks of five years, with or without fresh deposits. You must apply within a year of maturity to extend with deposits."
    ] },
    { h: "Liquidity before maturity", p: [
      "PPF is a long lock-in. Partial withdrawals and loans against the balance are allowed only after a set number of years and within limits, and early closure is allowed only for specific reasons such as serious illness or higher education. Do not put money in PPF that you may need in the next few years."
    ] }
  ],
  cagr: [
    { h: "Why CAGR is better than absolute return", p: [
      "A gain of 50% in 2 years and a gain of 100% in 5 years are hard to compare as they stand. As CAGR, the first is about 22.5% a year and the second about 14.9% a year, so the first investment grew faster even though its total gain was smaller.",
      "In the calculator's example, ₹1 lakh growing to ₹2.4 lakh in 6 years is an absolute return of 140%, but a CAGR of about 15.7%. CAGR is the steady yearly rate that would have produced the same result."
    ] },
    { h: "What CAGR hides", p: [
      "CAGR smooths out the path. An investment that rises 50% one year and falls 50% the next ends at 75% of where it began, a CAGR of about −13.4% a year, even though the simple average of +50% and −50% is zero. Two investments can have the same CAGR and very different ups and downs along the way.",
      "CAGR also only works for a single amount invested at the start. If you invested in instalments, such as a SIP, or took money out along the way, use the XIRR Calculator instead."
    ] },
    { h: "Good uses of CAGR", ul: [
      "Comparing a fund's long-term growth with its benchmark index over the same period.",
      "Checking a company's revenue or profit growth over five or ten years.",
      "Turning a property's purchase and sale price into a yearly return you can compare with other investments.",
      "Testing whether a projection is realistic: a plan that needs a 25% CAGR for twenty years is probably too hopeful."
    ] }
  ]
};
