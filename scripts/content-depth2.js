// Batch 2 of deeper calculator sections, merged by build.js the same way as content-depth.js.
// Every figure was worked out with the calculator's own code, using its example values unless the text says otherwise.
// Tax figures for income tax follow the FY 2026-27 rules that calculator was reviewed against; other rules are described without figures that change.
module.exports = {
  "income-tax": [
    { h: "How the calculator works out your tax", p: [
      "It follows the same steps as your return. First it takes your salary and subtracts the standard deduction: ₹75,000 under the new regime and ₹50,000 under the old one for FY 2026-27. Other income is added on top. Under the old regime it then subtracts the deductions you enter, with each one held to its legal limit. The result is your taxable income.",
      "Tax is then charged slab by slab, so each rate applies only to the part of income inside that slab. After that the calculator applies the rebate under section 87A, adds surcharge if your income is high enough, and adds 4% health and education cess on the total."
    ] },
    { h: "The ₹12 lakh rebate and marginal relief", p: [
      "Under the new regime, the rebate means there is no tax when taxable income is up to ₹12 lakh. For a salaried person, that is a salary of up to ₹12.75 lakh, because the ₹75,000 standard deduction comes off first. At ₹10 lakh or ₹12.75 lakh of salary, the new regime tax is zero, while the old regime with no deductions would charge about ₹1.07 lakh and ₹1.87 lakh.",
      "Just above the limit, marginal relief stops the tax from jumping. At a salary of ₹13 lakh, taxable income is ₹12.25 lakh, and the tax cannot be more than the ₹25,000 by which income crosses ₹12 lakh. With cess, the tax is ₹26,000, not the much larger amount the slabs alone would give."
    ] },
    { h: "When does the old regime still win?", p: [
      "Only when your deductions are large. On a ₹15 lakh salary with ₹1.75 lakh of deductions (full 80C and ₹25,000 of health insurance), the new regime saves about ₹1.05 lakh. The old regime needs about ₹3.7 lakh more in deductions just to match it.",
      "Add an HRA exemption of ₹2 lakh, home loan interest of ₹2 lakh and ₹50,000 of extra NPS to the same salary, a total of ₹6.25 lakh in deductions, and the old regime comes out about ₹16,900 cheaper. At ₹25 lakh of salary, even ₹7.5 lakh of deductions leaves the new regime about ₹15,600 ahead. The break-even point rises with income, so the old regime mostly suits people with rent and a home loan at the same time."
    ] },
    { h: "Tips before you choose", ul: [
      "Use the deductions you will actually claim, not the ones you might. An investment made only to save tax should still make sense on its own.",
      "Salaried employees can choose a regime each year when they file. People with business income have far fewer chances to switch, so check the rules if that applies to you.",
      "Tell your employer which regime you plan to use, so the right amount of TDS is deducted each month and you are not left with a large bill or refund at the end of the year.",
      "Employer contributions to NPS can be deducted in both regimes, within limits. If your employer offers it, it can lower tax even under the new regime.",
      "This calculator covers salary and ordinary income. Capital gains, such as on shares and mutual funds, are taxed at their own rates; use the Capital Gains Tax Calculator for those."
    ] }
  ],
  gst: [
    { h: "Adding GST versus removing it", p: [
      "The two calculations are not mirror images. Adding 18% to ₹1,000 gives ₹1,180. But taking 18% off ₹1,180 gives ₹967.60, not ₹1,000, because 18% of ₹1,180 is a larger number than 18% of ₹1,000. The correct way is to divide: ₹1,180 × 100 ÷ 118 = ₹1,000, so the GST inside is ₹180.",
      "The same applies at every rate. At 5%, a price of ₹1,050 including GST is ₹1,000 before tax with ₹50 of GST. A quick check: the price before GST multiplied by (1 + rate) should give back the price you started with."
    ] },
    { h: "Where this comes up", ul: [
      "Shopping: the printed MRP already includes GST, so the calculator's 'already includes GST' rows tell you how much of a price is tax.",
      "Invoicing: a quote 'plus GST' means the GST is added on top. A quote 'inclusive of GST' means it is already inside, and your income is lower than the quoted figure.",
      "Freelancing and small business: if a client agrees to a fixed total, work out the GST inside it before you calculate your own earnings.",
      "Comparing quotes: always compare suppliers on the same basis, either both before GST or both including it."
    ] },
    { h: "CGST, SGST and IGST in practice", p: [
      "The total GST is the same whichever way it is split. On a sale within one state, the GST is shared equally between the Centre (CGST) and the state (SGST or UTGST). On a sale from one state to another, the whole amount is charged as IGST. For a buyer, the split mainly matters for checking that an invoice is correct. For a registered business, it matters for claiming input tax credit, which lets you set the GST you paid on purchases against the GST you collect on sales."
    ] },
    { h: "Common mistakes", ul: [
      "Subtracting the rate from an inclusive price instead of dividing by (100 + rate).",
      "Applying GST to a discount the wrong way: GST is charged on the price after a discount shown on the invoice, not on the original price.",
      "Using an out-of-date rate. GST rates are revised from time to time by the GST Council, so check the current rate for your goods or service on the official GST portal or with a tax adviser.",
      "Rounding each line of a long bill. Small rounding differences add up; check the invoice total as well."
    ] }
  ],
  retirement: [
    { h: "How the retirement age changes the plan", p: [
      "With the example values (age 30, ₹50,000 of monthly expenses, 6% inflation, ₹5 lakh already saved, 12% before and 8% after retirement, planning to 85), retiring at 60 needs a corpus of about ₹6.95 crore and a monthly SIP of about ₹14,588.",
      "Retiring at 55 needs a smaller corpus of about ₹5.97 crore, because expenses have had five fewer years to rise, but the SIP almost doubles to about ₹26,239. You have five fewer years to save, your money has less time to grow, and the corpus must last 30 years instead of 25. Working until 65 drops the SIP to about ₹6,931."
    ] },
    { h: "Why starting early matters so much", p: [
      "Keeping retirement at 60 and the other values the same, a 25-year-old needs a SIP of about ₹9,285, a 30-year-old about ₹14,588, a 35-year-old about ₹22,142 and a 40-year-old about ₹33,373. Every five years of delay raises the monthly amount by roughly half. The corpus needed is larger for a younger person, because prices have longer to rise, but the extra years of compounding more than make up for it."
    ] },
    { h: "The assumptions that move the answer most", p: [
      "Inflation is the biggest one. At 5% the corpus needed is about ₹4.72 crore; at 7% it is about ₹10.2 crore. Planning for a longer life also costs more: planning to 90 instead of 85 raises the corpus to about ₹7.99 crore. A lower return after retirement does the same: at 6% instead of 8%, the corpus rises to about ₹8.62 crore.",
      "Because these inputs are uncertain, it is wise to plan with a cautious mix, such as slightly higher inflation and slightly lower returns than you expect, and to rerun the numbers every year or two."
    ] },
    { h: "Making the number manageable", ul: [
      "Count what you already have: EPF, PPF, NPS and existing mutual funds all go towards the corpus. Use the EPF and NPS calculators to estimate their value at retirement.",
      "Raise your retirement SIP each year with your salary; a step-up SIP closes much of the gap.",
      "Keep health insurance into retirement. A large medical bill is the most common way a retirement plan is derailed.",
      "Plan to clear your home loan before you retire, so your expenses at retirement are lower.",
      "As retirement nears, move part of the money into safer assets, so a market fall just before you stop working does less damage."
    ] }
  ],
  "goal-planner": [
    { h: "How the time to the goal changes the SIP", p: [
      "With the example values, a goal costing ₹50 lakh today, 6% inflation, a 12% return and ₹2 lakh already saved, the monthly SIP is about ₹76,713 for a goal 5 years away, ₹35,699 for 10 years and ₹21,372 for 15 years.",
      "The goal itself costs more the further away it is: about ₹66.9 lakh in 5 years and ₹1.2 crore in 15. But the longer horizon gives compounding more time to work. Over 15 years, growth provides about ₹69.4 lakh of the target, while over 5 years it provides only about ₹17.3 lakh."
    ] },
    { h: "The effect of inflation and return", p: [
      "For the 10-year goal, raising inflation from 6% to 8% lifts the future cost from about ₹89.5 lakh to about ₹1.08 crore and the SIP to about ₹43,620. Lowering the return from 12% to 10% lifts the SIP to about ₹40,730, and at 8% it is about ₹46,210.",
      "Use an inflation rate that suits the goal. Education and medical costs have often risen faster than general prices, while some goods have risen more slowly."
    ] },
    { h: "Money already saved counts for a lot", p: [
      "With nothing saved, the 10-year SIP is about ₹38,540. The example's ₹2 lakh brings it down to ₹35,699. With ₹10 lakh already put aside, the SIP falls to about ₹24,334, because ₹10 lakh growing at 12% for 10 years is worth about ₹33 lakh by the goal date."
    ] },
    { h: "Planning several goals", ul: [
      "Give each goal its own amount, date and SIP, rather than one pool for everything. It is easier to see which goal is on track.",
      "Put short goals, under about 3 years, in safer options such as deposits or debt funds, because equity can fall just when you need the money.",
      "For long goals, start with more equity and move gradually to safer assets in the last 2 to 3 years.",
      "Review each goal once a year, and raise the SIP if costs have risen faster than you assumed."
    ] }
  ],
  "compound-interest": [
    { h: "How compounding frequency changes the result", p: [
      "₹1 lakh at 8% for 10 years grows to about ₹2,15,892 with yearly compounding, ₹2,20,804 with quarterly compounding and ₹2,21,964 with monthly compounding. The effective annual rates are 8.00%, 8.24% and 8.30%.",
      "Frequency matters, but less than people expect. The jump from yearly to quarterly compounding is worth about ₹4,900 here; quarterly to monthly adds only about ₹1,160 more. Time and rate matter far more."
    ] },
    { h: "Time is the real engine", p: [
      "At 8% compounded quarterly, ₹1 lakh earns about ₹1.21 lakh of interest in 10 years, ₹3.88 lakh in 20 years and ₹9.77 lakh in 30 years. Simple interest at the same rate would earn ₹80,000, ₹1.6 lakh and ₹2.4 lakh.",
      "In the first 10 years compounding adds about ₹41,000 over simple interest. Over 30 years it adds about ₹7.4 lakh. The extra grows faster and faster, because more and more of each year's interest is earned on interest from earlier years."
    ] },
    { h: "A quick mental check: the Rule of 72", p: [
      "Divide 72 by the annual rate to estimate how many years it takes for money to double. At 8%, that is about 9 years, which matches the calculator: ₹1 lakh at 8% doubles to about ₹2 lakh in roughly 9 years and reaches about ₹4 lakh in roughly 18. The Rule of 72 Calculator gives the exact figure for any rate."
    ] },
    { h: "Compounding works against you on debt", p: [
      "The same mathematics makes unpaid debt grow quickly. A credit card balance that is not cleared in full is charged interest on interest every month, often at a high rate. That is why clearing high-interest debt is usually the best 'investment' available. The Credit Card Interest Calculator shows how fast a balance grows."
    ] }
  ],
  epf: [
    { h: "What the example shows", p: [
      "With basic pay plus DA of ₹30,000 a month at age 30, a 5% yearly salary increase, an 8.25% interest rate and retirement at 58, the EPF balance reaches about ₹95.8 lakh. Your own contributions add up to about ₹25.2 lakh and the employer's EPF share about ₹7.7 lakh. Interest of about ₹62.9 lakh is the largest part, which shows how much of EPF's value comes from staying invested for decades."
    ] },
    { h: "Salary growth and starting age", p: [
      "If your basic pay never rose, the same account would reach only about ₹58.6 lakh. With 8% yearly increases it would reach about ₹1.36 crore, because contributions are a percentage of a growing salary.",
      "Starting at 25 instead of 30 gives about ₹1.57 crore; starting at 40 gives about ₹31.9 lakh. Withdrawing the whole balance at 50 instead of letting it run to 58 cuts the result to about ₹40.4 lakh, so every early withdrawal has a large long-term cost."
    ] },
    { h: "The interest rate and voluntary contributions", p: [
      "The rate is declared every year by the EPFO and has changed over time. At 7.5% instead of 8.25%, the balance at 58 would be about ₹85.8 lakh, about ₹10 lakh less.",
      "You can contribute more than 12% through the Voluntary Provident Fund (VPF), which earns the same rate. Raising your contribution to 20% of basic pay lifts the example's balance to about ₹1.45 crore. The employer's share does not rise with VPF. Interest on employee contributions above a yearly limit is taxable, so check the current limit before adding a large VPF amount."
    ] },
    { h: "Protecting your EPF when you change jobs", ul: [
      "Your UAN (Universal Account Number) stays the same across jobs. Make sure each new employer links your EPF account to it.",
      "Transfer the old balance to the new account rather than withdrawing it. A withdrawal breaks compounding and may be taxable if your total service is under five years.",
      "Keep your KYC details (Aadhaar, PAN and bank account) up to date on the EPFO portal, so transfers and claims go through smoothly.",
      "Check your passbook once or twice a year to confirm that both your and your employer's contributions are being credited."
    ] }
  ],
  nps: [
    { h: "What the example shows", p: [
      "₹5,000 a month from age 30 to 60, at an assumed 10% return, builds a corpus of about ₹1.14 crore from ₹18 lakh of contributions. With 20% used to buy an annuity at 6%, you could withdraw about ₹91.2 lakh as a lump sum and receive a pension of about ₹11,400 a month."
    ] },
    { h: "Return and starting age", p: [
      "NPS returns are not guaranteed, because the money is invested in equity and bonds. At 8% the same contributions build about ₹75 lakh; at 12%, about ₹1.76 crore. The difference is large, which is why the share of equity you choose matters.",
      "Starting at 25 instead of 30 grows the corpus to about ₹1.91 crore, for only ₹3 lakh more in contributions. Starting at 40 gives about ₹38.3 lakh. Doubling the contribution to ₹10,000 a month from 30 doubles the corpus to about ₹2.28 crore."
    ] },
    { h: "The annuity and the pension", p: [
      "The pension depends on how much of the corpus buys an annuity and the annuity rate at that time. In the example, using 40% instead of 20% doubles the pension to about ₹22,800 a month but lowers the lump sum to about ₹68.4 lakh. A 7% annuity rate instead of 6% gives about ₹13,300 a month.",
      "Annuity rates are set by insurers when you retire, not when you join, so the pension figure is an estimate. The annuity income is taxed as income each year."
    ] },
    { h: "Choices inside NPS", ul: [
      "Tier I is the main pension account, with tax benefits and withdrawal limits. Tier II is an optional, flexible account without those benefits.",
      "You can choose 'auto choice', which reduces equity as you get older, or 'active choice', where you set the mix yourself within limits.",
      "You can pick and change the pension fund manager that invests your money.",
      "Under the old regime, an extra deduction is available for your own NPS contributions above the 80C limit. Employer contributions can be deducted in both regimes, within a limit linked to salary.",
      "Withdrawal and annuity rules have changed in recent years, so check PFRDA's current rules before you plan your exit."
    ] }
  ],
  ssy: [
    { h: "What the example shows", p: [
      "Depositing ₹1.5 lakh at the start of each year for 15 years, at an assumed 8.2% compounded yearly, builds about ₹71.8 lakh by maturity, from ₹22.5 lakh of deposits. About ₹49.3 lakh is tax-free interest. Much of it is earned in the last six years, when no deposits are due but the whole balance keeps growing."
    ] },
    { h: "Smaller deposits and rate changes", p: [
      "Because the result scales with the deposit, ₹1 lakh a year gives about ₹47.9 lakh and ₹50,000 a year about ₹23.9 lakh. The rate is reviewed every quarter, so the real result will differ. At 7.6% throughout, ₹1.5 lakh a year would build about ₹65.9 lakh."
    ] },
    { h: "Opening the account early", p: [
      "The account matures 21 years after it is opened, not when your daughter reaches a set age. Opening it at birth means it matures when she is 21; opening it at 5 means it matures at 26. The amount is the same in both cases, so if the money is meant for her higher education, opening early makes it available sooner."
    ] },
    { h: "Getting the most from the scheme", ul: [
      "Deposit early in the financial year. Interest is worked out on the lowest balance between the 5th and the end of each month, so a deposit before 5 April earns interest for the whole year.",
      "Make at least the minimum deposit every year, or the account goes into default and needs a small penalty to revive.",
      "After she turns 18, part of the balance can be withdrawn for her higher education, and the account can be closed early for her marriage, within the scheme's rules.",
      "Deposits qualify for a deduction only under the old tax regime, but the interest and maturity amount are tax-free in both."
    ] }
  ],
  hra: [
    { h: "How the rent you pay changes the exemption", p: [
      "Take the example basic salary of ₹5 lakh a year and HRA of ₹2.5 lakh. With rent of ₹3 lakh, the whole ₹2.5 lakh is tax-free in a metro city. With rent of ₹2.4 lakh, the tax-free amount is ₹1.9 lakh, and with rent of ₹1.8 lakh it is ₹1.3 lakh. In both cases the limit that applies is rent minus 10% of basic, which is ₹50,000 less than the rent.",
      "If the rent is ₹50,000 a year, which is not more than 10% of basic, no HRA is tax-free at all. Whatever your city, the exemption can never be more than the HRA you actually receive."
    ] },
    { h: "Metro or not?", p: [
      "Only Delhi, Mumbai, Kolkata and Chennai count as metros for this rule. Cities such as Bengaluru, Hyderabad and Pune use the 40% limit. The city limit only matters when it is the smallest of the three amounts. In the example, the 40% limit of ₹2 lakh is lower than both the HRA and rent minus 10% of basic, so a non-metro employee gets ₹50,000 less tax-free HRA than a metro one."
    ] },
    { h: "HRA and the choice of tax regime", p: [
      "The HRA exemption exists only in the old regime. For people paying high rent, it is often the largest single deduction and the main reason the old regime can still save tax. Enter your tax-free HRA from this calculator into the Income Tax Calculator to see which regime costs less overall."
    ] },
    { h: "Claiming it correctly", ul: [
      "Keep rent receipts or a rent agreement, and pay rent by bank transfer where possible, so there is a clear record.",
      "If your yearly rent is above ₹1 lakh, your employer will ask for your landlord's PAN.",
      "You can pay rent to a parent and claim HRA, provided you really pay it and the parent shows it as income. You cannot claim HRA for rent paid to your spouse.",
      "It is possible to claim both HRA and home loan interest in some cases, for example when the home you own is in a different city from where you work.",
      "If your salary has no HRA component, section 80GG offers a smaller deduction for rent under the old regime, within limits."
    ] }
  ],
  gratuity: [
    { h: "How years of service are counted", p: [
      "Under gratuity law, a final part-year of more than six months counts as a full year. With wages of ₹60,000 for gratuity, 7 years and 4 months of service counts as 7 years and gives about ₹2.42 lakh, while 7 years and 7 months counts as 8 years and gives about ₹2.77 lakh. If you are close to the six-month mark, a few extra weeks of service can add a full year's gratuity.",
      "For a permanent employee, the 5-year minimum still applies before any gratuity is due, except on death or disability."
    ] },
    { h: "How the wage rule changes the amount", p: [
      "Under the labour codes, wages for gratuity are at least half of your total pay. In the example, basic pay plus DA is ₹50,000 and total pay is ₹1.2 lakh, so wages are raised to ₹60,000 and 10 years of service gives about ₹3.46 lakh. If total pay were ₹1 lakh or less, half of it would not exceed ₹50,000, so basic pay plus DA would be used and the gratuity would be about ₹2.88 lakh.",
      "The income-tax exemption is still worked out on basic pay plus DA, so when the wage rule raises your gratuity, the extra part can be taxable. In the example, about ₹57,700 is taxable."
    ] },
    { h: "Longer careers and the tax-free limit", p: [
      "With the same pay, 20 years of service gives about ₹6.92 lakh. For a senior employee with basic pay plus DA of ₹1.5 lakh and 30 years of service, gratuity is about ₹26 lakh. The tax-free part is capped by the limit set by law, entered as ₹20 lakh in the calculator, so about ₹6 lakh of that would be taxable. Check the limit that applies to you, since it is revised from time to time and differs for some government employees."
    ] },
    { h: "Practical points", ul: [
      "Gratuity is usually paid within 30 days of it becoming due. If it is delayed, the law provides for interest.",
      "Submit a nomination form to your employer, so the gratuity reaches your family without delay if something happens to you.",
      "Gratuity cannot normally be withheld for minor reasons, but it can be forfeited in specific cases of misconduct set out in the law.",
      "If your employer is not covered by gratuity law, any gratuity paid is at the employer's discretion or under your contract, and is usually worked out on a 30-day month."
    ] }
  ]
};
