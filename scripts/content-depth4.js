// Batch 4 of deeper calculator sections (loans and everyday money), merged by build.js the same way as content-depth.js.
// Every figure was worked out with the calculator's own code, using its example values unless the text says otherwise.
// Scheme rates and limits are quoted only as the calculator's editable defaults; rules that change are described without figures.
module.exports = {
  "balance-transfer": [
    { h: "The remaining tenure decides most of the saving", p: [
      "In the example, moving ₹40 lakh from 9.25% to 8.5% with 18 years left saves about ₹3.78 lakh after ₹25,000 of costs. With only 8 years left, the same rate cut saves about ₹1.24 lakh, and with 3 years left only about ₹25,000, because the interest saved, about ₹50,000, is only twice the cost of switching.",
      "A smaller loan saves less too. On ₹20 lakh with 18 years left, the net saving is about ₹1.77 lakh, and it takes about 27 months to recover the costs instead of 14. A balance transfer pays best on a large loan early in its life."
    ] },
    { h: "Small rate cuts and high fees", p: [
      "If the new rate is 9% instead of 8.5%, the cut is only 0.25 percentage points. The EMI falls by about ₹627 a month and the net saving is about ₹1.1 lakh, with costs recovered in about 40 months. If switching costs are ₹60,000 instead of ₹25,000, the saving falls to about ₹75,000 and it takes 8 years to break even.",
      "As a rough guide, a cut of less than half a percentage point is rarely worth the paperwork unless the loan is large and has many years left."
    ] },
    { h: "Costs to ask about before you switch", ul: [
      "Processing fee of the new lender, often a percentage of the loan.",
      "Legal and technical valuation charges for the property.",
      "Stamp duty on the new loan documents, which depends on your state.",
      "Any foreclosure charge from your current lender. Floating-rate home loans taken by individuals generally have none, but check for fixed-rate loans.",
      "The time cost: collecting documents, signing and moving the property papers from one lender to the other."
    ] },
    { h: "Before you move, ask your current lender", p: [
      "Many banks will lower your rate for a small conversion fee if you ask, especially if a competitor has made you an offer. That gets you most of the saving with less effort and none of the transfer costs. If they refuse, use the new lender's written offer to compare the net saving here, and check that the new rate is linked to a benchmark you understand, so it does not rise faster later."
    ] }
  ],
  "loan-eligibility": [
    { h: "How existing EMIs eat into eligibility", p: [
      "With ₹1 lakh of net monthly income and a 50% limit, you could take an EMI of ₹50,000 if you had no other loans, enough for a loan of about ₹57.6 lakh at 8.5% over 20 years. With ₹10,000 of existing EMIs, the loan falls to about ₹46.1 lakh. With ₹25,000 of existing EMIs, it falls to about ₹28.8 lakh.",
      "Every ₹1,000 of existing EMI cuts a 20-year home loan by about ₹1.15 lakh at this rate. Closing a small car or personal loan before you apply can raise your eligibility a lot."
    ] },
    { h: "Tenure and rate", p: [
      "Stretching the tenure from 20 to 30 years raises the loan for the same ₹40,000 EMI from about ₹46.1 lakh to about ₹52 lakh, but the total interest on it nearly doubles, from about ₹49.9 lakh to about ₹92 lakh. Shortening it to 15 years gives about ₹40.6 lakh.",
      "The rate matters too: at 9.5% instead of 8.5%, the same EMI supports about ₹42.9 lakh. A lender using a stricter 40% limit would allow an EMI of ₹30,000 and a loan of about ₹34.6 lakh."
    ] },
    { h: "Ways to raise your eligibility", ul: [
      "Add a co-applicant with an income, such as your spouse. Lenders count both incomes.",
      "Pay off or close small loans and credit card balances before you apply.",
      "Keep a good credit score by paying every EMI and card bill on time. A higher score can also get you a lower rate.",
      "Show all your regular income, such as rent or a steady bonus, with documents.",
      "Apply while you are younger. Lenders usually want the loan repaid by a set age, so a later start means a shorter tenure."
    ] },
    { h: "Eligibility is not affordability", p: [
      "The largest loan a lender will give you is not always the right one to take. An EMI at half your income leaves little room for savings, emergencies or a drop in income. Many people aim for total EMIs well below the lender's limit. The Home Affordability Calculator also counts your savings for the down payment, which often limits the price more than income does."
    ] }
  ],
  "rent-vs-buy": [
    { h: "Rent is the input that swings the answer", p: [
      "In the example, an ₹80 lakh home with an EMI of about ₹55,500, renting at ₹25,000 a month leaves the renter about ₹99 lakh ahead after 20 years, because the renter invests the down payment, the buying costs and the large monthly gap.",
      "At ₹35,000 rent, buying ends about ₹8 lakh ahead, close to even. At ₹45,000 rent, buying ends about ₹1.15 crore ahead. The ratio of yearly rent to the home's price, called the rental yield, is the single best quick guide: when rent is a small share of the price, renting tends to win on paper."
    ] },
    { h: "Home prices and investment returns", p: [
      "If the home's value rises 7% a year instead of 5%, the two choices end almost level, with renting only about ₹2 lakh ahead. At 3%, renting wins by about ₹1.67 crore.",
      "The renter's advantage depends on actually investing the difference and earning a decent return. At 8% instead of 10%, renting is ahead by only about ₹6.9 lakh. At 12%, it is ahead by about ₹2.3 crore. If the money would not really be invested, buying usually comes out ahead."
    ] },
    { h: "What the numbers leave out", ul: [
      "Maintenance, repairs, society charges and property tax, which add to the cost of owning.",
      "Tax benefits on home loan interest and principal, where you can claim them, which lower the cost of owning.",
      "Selling costs and the time it can take to sell a home.",
      "Moving costs and the risk of a landlord asking you to leave, which add to the cost of renting.",
      "Security and the freedom to change your home as you wish, which matter to many people more than money."
    ] },
    { h: "A sensible way to decide", p: [
      "Run the calculator with cautious values for home price growth and investment return, and with your real rent. If buying wins or is close, and you plan to stay in the city for many years, buying is a reasonable choice. If renting wins by a wide margin, renting and investing steadily is likely the better financial choice. Either way, check the EMI against your income with the Home Affordability Calculator."
    ] }
  ],
  "home-affordability": [
    { h: "Savings usually set the limit", p: [
      "In the example, ₹1.5 lakh of monthly income supports a loan of about ₹86.4 lakh, but ₹20 lakh of savings only stretches to a home of about ₹74 lakh, after a 20% down payment and 7% buying costs. The loan used is about ₹59.3 lakh, well below what the income allows.",
      "With ₹30 lakh of savings, the price rises to about ₹1.09 crore, and now income is the limit. More savings still help after that, but more slowly: ₹40 lakh gives about ₹1.18 crore and ₹50 lakh about ₹1.27 crore, because the loan stays at its income limit and the extra savings only add to the down payment."
    ] },
    { h: "Existing EMIs and tenure", p: [
      "With ₹50 lakh of savings and an existing EMI of ₹20,000, the largest loan falls to about ₹63.4 lakh and the price you can afford to about ₹1.06 crore. A 25-year tenure instead of 20 raises the loan to about ₹93.1 lakh and the price to about ₹1.34 crore, at the cost of more years of interest."
    ] },
    { h: "Why buying costs matter", p: [
      "Stamp duty, registration and other costs usually have to be paid from your own money, as lenders generally do not finance them. At 7%, they add about ₹5.2 lakh to a ₹74 lakh home. Leave room for interiors, furniture, moving and a few months of emergency savings as well, so you do not empty your accounts on the day you get the keys."
    ] },
    { h: "Points to keep in mind", ul: [
      "RBI caps the loan-to-value ratio, and the cap is lower for larger loans, so expensive homes need a bigger down payment.",
      "A longer tenure raises the price you can afford but adds a lot of interest. The EMI Calculator shows how much.",
      "Plan for rate rises. On a floating-rate loan, the EMI or tenure can go up if rates rise.",
      "Ask whether the price includes parking, club membership and other charges, which are often extra."
    ] }
  ],
  "credit-card-interest": [
    { h: "The minimum due is a trap", p: [
      "At 3.5% a month plus GST, a card's interest works out to about 51% a year. On ₹50,000, the first month alone adds about ₹2,065 in interest and GST. Paying only a 5% minimum due, the balance takes about 23 years to clear and costs about ₹1.81 lakh, more than three times what you borrowed.",
      "The minimum due shrinks as the balance shrinks, so you pay less and less while interest keeps running. That is why the balance lasts for decades."
    ] },
    { h: "How a fixed payment changes everything", p: [
      "Paying a fixed amount each month instead of the minimum makes a huge difference. At ₹2,500 a month, the ₹50,000 is cleared in about 3 years 7 months with about ₹57,000 of interest and GST. At ₹3,000 a month, in about 2 years 5 months with about ₹36,400. At ₹5,000, in about 14 months with about ₹15,800. At ₹10,000, in about 6 months with about ₹7,200.",
      "Even a modest fixed payment, kept the same while the balance falls, clears the debt many times faster than the minimum."
    ] },
    { h: "Ways to get out of card debt", ul: [
      "Stop using the card for new purchases while you carry a balance. New spending usually loses its interest-free period and is charged interest from day one.",
      "Convert the balance into an EMI plan with your card issuer, which usually has a much lower rate.",
      "Take a personal loan at a lower rate to clear the card, then repay the loan. At 2% a month instead of 3.5%, a fixed ₹5,000 a month clears ₹50,000 in about a year with about ₹7,700 of interest and GST.",
      "If you have more than one card, pay the minimum on all of them and put every extra rupee on the one with the highest rate.",
      "Once you are clear, set up an automatic payment of the full bill every month."
    ] },
    { h: "Effect on your credit score", p: [
      "Paying late hurts your credit score, and a high balance compared with your card limit can hurt it too. Keeping your card balances low compared with your limits, and paying on time, helps keep your score healthy. The Credit Utilisation Calculator shows your ratio."
    ] }
  ],
  "flat-vs-reducing": [
    { h: "The real rate is close to double the flat rate", p: [
      "A 10% flat rate works out to a reducing rate of about 18% for a 1-year loan, about 17.9% for 3 years and about 17.3% for 5 years. An 8% flat rate over 3 years is about 14.6% reducing, and a 12% flat rate over 2 years is about 21.6%.",
      "As a rough rule, the reducing rate is about 1.7 to 1.9 times the flat rate for typical tenures. The calculator gives the exact figure."
    ] },
    { h: "How much more you pay", p: [
      "On ₹5 lakh at a 10% flat rate over 3 years, you pay ₹1.5 lakh of interest. If 10% were a reducing rate, the interest would be about ₹80,800, so the flat rate costs about ₹69,200 more. Over 5 years, the extra is about ₹1.13 lakh.",
      "The difference arises because a flat rate charges interest on the full ₹5 lakh for the whole term, even in the final months when you owe very little."
    ] },
    { h: "Where flat rates appear", ul: [
      "Some personal loans and consumer durable loans from smaller lenders.",
      "Some car and two-wheeler loans, especially from dealers.",
      "Loans quoted as 'only X% per year' with a fixed interest amount added to the principal.",
      "Gold loans and some microfinance loans may use different methods; always ask how interest is charged."
    ] },
    { h: "Comparing loan offers fairly", p: [
      "Ask every lender for the annual percentage rate (APR) or the reducing-balance rate, along with the processing fee and any other charges. Lenders regulated by RBI are required to give a key facts statement that shows the APR including fees. Compare loans on that figure, not on the headline rate, and check the total amount you will repay."
    ] }
  ],
  inflation: [
    { h: "Inflation compounds over time", p: [
      "At 6% inflation, prices rise about 79% in 10 years, about 221% in 20 years and about 474% in 30 years. ₹1 lakh of today's spending becomes about ₹1.79 lakh, ₹3.21 lakh and ₹5.74 lakh. In buying power, ₹1 lakh kept as cash shrinks to about ₹55,800, ₹31,200 and ₹17,400 of today's money."
    ] },
    { h: "Small changes in the rate matter", p: [
      "Over 10 years, ₹1 lakh of spending becomes about ₹1.48 lakh at 4% inflation, ₹1.79 lakh at 6%, ₹1.97 lakh at 7% and ₹2.16 lakh at 8%. Two percentage points of inflation either side of 6% change the 10-year cost by more than ₹30,000 on every lakh.",
      "For long-term planning, test your plans at a couple of rates, not just one."
    ] },
    { h: "Your inflation is not the headline number", p: [
      "Official inflation measures an average basket of goods and services. Your own costs depend on what you buy. School and college fees, healthcare and rent in large cities have often risen faster than general prices, while electronics have often become cheaper. A family with school-going children, or a retiree with high medical costs, may face higher inflation than the published figure."
    ] },
    { h: "Using this in planning", ul: [
      "Turn every future goal into future rupees before planning how much to save. The Goal Planner does this for you.",
      "Compare investments by their real return, after tax and inflation. The Real Return Calculator does this.",
      "In retirement, plan for withdrawals that rise each year. The Inflation-Adjusted SWP Calculator shows how long a corpus lasts.",
      "Review your plans every year or two, using the actual inflation since your last review."
    ] }
  ],
  scss: [
    { h: "What the example shows", p: [
      "At the default rate of 8.2%, a deposit of ₹15 lakh pays ₹30,750 every quarter, about ₹10,250 a month on average. Over 5 years that is ₹6.15 lakh of interest, and the ₹15 lakh is returned at the end. A deposit at the maximum of ₹30 lakh, the limit at the time of writing, pays ₹61,500 a quarter.",
      "The interest is paid out, not added to the deposit. If you do not need it, you have to reinvest it yourself, for example in an RD or a debt fund."
    ] },
    { h: "Why the rate is locked in", p: [
      "The rate on a new SCSS deposit is fixed for its whole term, even if the government lowers the rate for new deposits later. That makes it useful for locking in a good rate at the start of retirement. If rates are high when you retire, investing early in the year can secure them for five years."
    ] },
    { h: "Things to know before investing", ul: [
      "Interest is taxable at your slab rate, and TDS applies above a yearly threshold. If your income is below the taxable limit, you can submit a declaration to avoid TDS.",
      "The deposit qualifies for a deduction under section 80C, but only in the old tax regime.",
      "You can hold an account alone or jointly with your spouse. Each spouse who qualifies can open an account, so a couple can invest up to twice the limit.",
      "The account matures after 5 years and can be extended once, for a further block of years, within the rules.",
      "Early closure is allowed with a deduction from the deposit, which is larger if you close in the first two years."
    ] },
    { h: "Building a retirement income", p: [
      "SCSS is often combined with the Post Office Monthly Income Scheme, an FD ladder and a systematic withdrawal from a mutual fund. SCSS and POMIS give safe, fixed income; a balanced or debt fund SWP gives some growth to keep pace with inflation. The SWP Calculator and the Inflation-Adjusted SWP Calculator help plan that part."
    ] }
  ],
  pomis: [
    { h: "What the example shows", p: [
      "At the default rate of 7.4%, ₹9 lakh, the single-account limit at the time of writing, pays ₹5,550 a month, or ₹66,600 a year. A joint account at its ₹15 lakh limit pays ₹9,250 a month, or ₹1.11 lakh a year, and ₹5.55 lakh over the 5 years.",
      "The deposit itself does not grow. The ₹9 lakh returned after 5 years buys less than it did at the start, because of inflation, so treat POMIS as an income source, not a way to grow money."
    ] },
    { h: "Making the most of the monthly income", ul: [
      "If you do not need the income every month, set up a post office recurring deposit and let the interest flow into it. The RD Calculator shows what that builds.",
      "Line up POMIS maturity with other deposits, so you are not reinvesting everything at once when rates may be low.",
      "Interest is credited to your post office savings account or bank account; set this up when you open the account."
    ] },
    { h: "Tax and early closure", p: [
      "The interest is taxable at your slab rate, and the deposit does not qualify for a section 80C deduction. Early closure is allowed after the first year, with a deduction from the deposit that is larger in the first three years. Check the current rules at the post office before you invest."
    ] },
    { h: "POMIS compared with other options", p: [
      "For people over 60, SCSS usually pays a higher rate on a larger limit, with quarterly instead of monthly payouts. A bank FD with monthly payout is more flexible and can be broken at any time, but its rate may be lower and depends on the bank. Many retirees use more than one, so the monthly income comes from several sources."
    ] }
  ],
  "term-insurance": [
    { h: "The assumptions that move the cover", p: [
      "In the example, replacing ₹6 lakh of yearly expenses for 25 years costs about ₹1.34 crore, and with loans and goals added and savings taken away, the cover needed is about ₹1.69 crore. If the family needs support for 30 years, the cover rises to about ₹1.93 crore. For 15 years, it falls to about ₹1.19 crore.",
      "The return on the payout matters too. At 8%, the cover needed falls to about ₹1.56 crore. If the return only matches 6% inflation, the expense part is simply 25 years × ₹6 lakh = ₹1.5 crore, and the total cover is ₹1.85 crore."
    ] },
    { h: "Count what you already have", p: [
      "Existing life cover, such as a group policy from your employer, reduces what you need to buy. With ₹50 lakh of existing cover, the example needs about ₹1.19 crore more. But group cover usually ends when you leave the job, so many people keep a personal term policy large enough to stand on its own."
    ] },
    { h: "Choosing a policy", ul: [
      "Buy pure term insurance for protection. Policies that mix insurance with investment usually give much less cover for the same premium. The Insurance Policy Return Calculator shows the return on such policies.",
      "Choose a term that lasts until your dependants are independent and your loans are paid, often until about 60 or 65.",
      "Buy early. Premiums are lower when you are young and healthy, and they stay fixed for the whole term.",
      "Disclose your health, habits and existing policies honestly. Hiding something is a common reason claims are rejected.",
      "Consider a policy under the Married Women's Property Act, which keeps the payout for your spouse and children, safe from creditors."
    ] },
    { h: "Review the cover as life changes", p: [
      "Your need for cover rises with a new home loan, a child or a higher lifestyle, and falls as loans are repaid and savings grow. Rerun the calculator after major life events. If the gap is large, a second term policy is often simpler and cheaper than replacing the first one."
    ] }
  ]
};
