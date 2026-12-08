// Batch 3 of deeper calculator sections (stocks and mutual funds), merged by build.js the same way as content-depth.js.
// Every figure was worked out with the calculator's own code, using its example values unless the text says otherwise.
// Tax rates, charges and limits are described without figures that change, except where the calculator's editable defaults are quoted as examples.
module.exports = {
  average: [
    { h: "How many shares to buy to reach a target average", p: [
      "Say you hold 50 shares bought at ₹1,200 and the price has fallen to ₹980. To bring your average down to ₹1,100, you need to buy about 42 more shares at ₹980. The working is: (60,000 + 980 × x) ÷ (50 + x) = 1,100, which gives x ≈ 41.7. The Target Average Calculator does this for any target.",
      "The further your target is from the current price, the more shares it takes. Getting close to the market price needs a very large purchase, because each new share only pulls the average part of the way down."
    ] },
    { h: "Averaging down shortens the recovery, it does not remove the loss", p: [
      "From ₹1,200, a fall to ₹980 is a drop of about 18.3%, and the stock needs to rise about 22.4% to get back to ₹1,200. After buying 30 more shares at ₹980, your average is ₹1,117.50, so a rise of about 14% is enough to break even.",
      "That sounds like progress, but your money at risk has also grown, from ₹60,000 to ₹89,400. If the price keeps falling, the loss is larger than it would have been. Averaging down only makes sense if your reasons for owning the stock still hold."
    ] },
    { h: "Questions to ask before averaging down", ul: [
      "Why did the price fall? A market-wide fall is different from bad news about the company's business, debt or management.",
      "Would you buy this stock today at this price if you did not already own it?",
      "How much of your portfolio will this one stock be after you buy more? A single holding that grows too large raises your risk.",
      "Are you buying in stages, so you have money left if the price falls further?",
      "Averaging up, buying more as the price rises, raises your average but adds to a position that is already working. It is a valid choice too."
    ] },
    { h: "Average price, charges and tax", p: [
      "For the break-even price, add the charges you paid on each purchase to its cost. For tax, the cost of shares you sell is worked out on a first-in, first-out basis: the shares you bought first are treated as sold first. Your broker's average price may therefore differ from the cost used to work out your capital gains."
    ] }
  ],
  brokerage: [
    { h: "How charges eat into a small trade", p: [
      "With the example rates, buying 100 shares at ₹450 and selling at ₹460 gives a gross profit of ₹1,000. Total charges are about ₹63, so you keep about ₹937. The break-even sell price is about ₹450.63.",
      "Now trade only 10 shares with the same prices. The gross profit is ₹100, but charges are about ₹49, so nearly half the profit is gone. If the price rises only ₹5, to ₹455, the charges leave you with just over ₹1. A fixed fee per order is a small share of a large trade and a large share of a small one."
    ] },
    { h: "What makes up the charges", p: [
      "In the 100-share example, brokerage of ₹20 per order is ₹40 of the ₹63 total. STT is about ₹11.50, GST about ₹7.70 and stamp duty about ₹1.35, with exchange charges and the SEBI fee adding a few rupees. With zero brokerage, the total falls to about ₹16 and the break-even price to about ₹450.16.",
      "STT and stamp duty are set by the government, exchange charges by the exchange, and GST applies to brokerage and fees. Only brokerage depends on your broker, which is why it is the part worth comparing."
    ] },
    { h: "Intraday, delivery and F&O are charged differently", p: [
      "The default values are an intraday-style example. For delivery trades, where you hold shares overnight or longer, STT is higher and is charged on both the buy and the sell side, stamp duty is higher, and many brokers charge no brokerage at all. Futures and options have their own rates again. A depository charge also applies when you sell shares from your demat account. Replace the defaults with the figures from your broker's charge sheet for the kind of trade you make."
    ] },
    { h: "Keeping costs down", ul: [
      "Trade fewer times with larger amounts, rather than many small trades.",
      "Check your contract note after each trade. It lists every charge and is the record you need for tax.",
      "Compare brokers on the trades you actually make. A low headline fee can come with higher charges elsewhere, such as account maintenance or call-and-trade fees.",
      "Remember that charges also lower your gain for tax purposes on delivery trades, but STT cannot be deducted."
    ] }
  ],
  "capital-gains": [
    { h: "What the example shows", p: [
      "With the default rates, 100 shares bought at ₹1,000 and sold at ₹1,800 after 18 months give a long-term gain of ₹80,000. Because that is below the ₹1.25 lakh yearly exemption, the tax is nil. Sold after 10 months instead, the same ₹80,000 is a short-term gain, and at 20% the tax is ₹16,000.",
      "On a larger long-term gain of ₹3 lakh, only the ₹1.75 lakh above the exemption is taxed. At 12.5% the tax is about ₹21,875, which is about 7.3% of the whole gain."
    ] },
    { h: "Holding period and timing", p: [
      "For listed shares and equity mutual funds, gains on units held for more than 12 months are long-term. If a sale is close to that line, waiting a little longer can change both the rate and whether the exemption applies. Count from the date of purchase to the date of sale, using the trade dates on your contract notes.",
      "The yearly exemption applies to your total long-term gains on listed equity in a financial year, not to each sale. If you have unused exemption, selling and buying back units to book gains within the limit can reset your cost higher. The LTCG Tax Harvesting Calculator shows how much you could book tax-free."
    ] },
    { h: "Setting off losses", ul: [
      "A short-term capital loss can be set off against both short-term and long-term gains.",
      "A long-term capital loss can be set off only against long-term gains.",
      "Losses you cannot use this year can be carried forward for up to eight years, but only if you file your return by the due date.",
      "Capital losses cannot be set off against salary or other income."
    ] },
    { h: "What the calculator leaves out", p: [
      "The estimate does not include surcharge, cess or the transaction charges you paid, and it assumes a single buy and a single sale. Shares bought before 1 February 2018 have special rules for working out their cost. For intraday trades and futures and options, profit is usually treated as business income, not capital gains. If any of these apply, check with a tax adviser."
    ] }
  ],
  xirr: [
    { h: "Why absolute return can mislead", p: [
      "With the example, ₹10,000 a month for 36 months is ₹3.6 lakh invested, and a value of ₹4.3 lakh is an absolute gain of about 19.4%. Spread over five years instead, ₹6 lakh growing to ₹8 lakh is an absolute gain of 33.3%, which looks better, but its XIRR is about 11.5% a year, slightly lower than the first SIP's 11.9%.",
      "The longer the period, the bigger the absolute return looks, even at the same yearly rate. XIRR takes time into account, so it is the fair way to compare."
    ] },
    { h: "Short periods swing wildly", p: [
      "Over just 12 months, ₹10,000 a month is ₹1.2 lakh invested. A value of ₹1.3 lakh gives an XIRR of about 15.7%, while a value of ₹1.1 lakh gives about −15%, even though the absolute change is only about 8% either way. Each instalment has been invested for only a few months on average, so annualising stretches a small change into a large yearly figure.",
      "For a SIP that is less than a year or two old, treat XIRR with caution. It becomes meaningful over three years or more."
    ] },
    { h: "Using XIRR well", ul: [
      "Compare your SIP's XIRR with the CAGR of the fund's benchmark index over the same period, and with what an FD would have paid.",
      "If you made extra purchases or partial withdrawals, use the XIRR function in a spreadsheet with the actual dates and amounts. Enter money invested as negative and the current value as positive.",
      "Your fund statement's XIRR may differ slightly from this calculator, because it uses exact dates and may include stamp duty.",
      "XIRR tells you what happened, not what will happen. A high recent XIRR is not a reason to expect the same in future."
    ] }
  ],
  "direct-vs-regular": [
    { h: "The cost grows with time", p: [
      "With the example values, ₹10,000 a month at 12% before costs, the 1% difference in expense ratio costs about ₹1.3 lakh over 10 years, about ₹11.6 lakh over 20 years and about ₹62 lakh over 30 years. As a share of the direct plan's corpus, the loss rises from about 5.7% to 12.5% to nearly 20%.",
      "A one-time investment is hit even harder, because all of it is exposed to the cost for the whole period. ₹10 lakh left for 20 years grows to about ₹88.2 lakh in the direct plan and about ₹73.7 lakh in the regular plan."
    ] },
    { h: "Small gaps still matter", p: [
      "The gap between the two plans differs from fund to fund. For the same 20-year SIP, a gap of 0.7% instead of 1% still costs about ₹8.3 lakh. Index funds usually have a much smaller gap, while some actively managed funds have a larger one. Check the expense ratios of both plans in the fund's factsheet."
    ] },
    { h: "Switching from regular to direct", ul: [
      "Switching is treated as a sale of the regular plan and a purchase of the direct plan, so it can trigger capital gains tax and, within the exit-load period, an exit load.",
      "One approach is to start new SIPs in the direct plan and move older units in stages, using the yearly long-term gains exemption.",
      "Units held for more than a year are usually cheaper to switch, because long-term gains are taxed at a lower rate and may fall within the exemption.",
      "Check the exit load with the Mutual Fund Exit Load Calculator before you switch."
    ] },
    { h: "What you give up in a direct plan", p: [
      "A regular plan's extra cost pays for the distributor's service: choosing funds, handling paperwork and keeping you invested in bad markets. If you would rather pay for advice, a fee-only adviser registered with SEBI can help you use direct plans and charge you openly instead. If you choose and review funds yourself, a direct plan keeps more of the return with you."
    ] }
  ],
  "sip-vs-lumpsum": [
    { h: "Why the gap grows with time", p: [
      "At a steady 12%, investing ₹6 lakh at once ends about ₹32,000 ahead of a SIP over 1 year, about ₹2.3 lakh ahead over 5 years, and about ₹7 lakh ahead over 10 years, where the SIP is only ₹5,000 a month. The longer the period, the more the lump sum gains from all its money being invested from the first day."
    ] },
    { h: "What a steady return hides", p: [
      "Real markets fall as well as rise. If the market drops by a third soon after you invest a lump sum, the whole amount takes the fall. A SIP spread over the same months buys part of its units at the lower prices, so it recovers sooner. If the market rises steadily, the lump sum wins, as the calculator shows.",
      "Nobody knows in advance which path the market will take. The real choice is between a higher expected outcome and a smoother ride."
    ] },
    { h: "A middle path for a large sum", ul: [
      "Park the money in a liquid or ultra-short fund and move it into equity in equal parts over 6 to 12 months through an STP. Your money earns something while it waits.",
      "Split it: invest part at once and the rest over a few months.",
      "Decide your equity share first. If a lump sum would make your portfolio much riskier than you are comfortable with, spreading it gives you time to adjust.",
      "Whatever you choose, write the plan down and follow it, rather than waiting for the 'right' moment, which rarely feels obvious."
    ] },
    { h: "Most people do both anyway", p: [
      "A salaried investor usually runs a monthly SIP from income and adds lump sums when a bonus, a maturity or a gift arrives. Treat the SIP as the base of the plan and lump sums as extras, invested in stages if they are large. The STP Calculator shows how a staged transfer works."
    ] }
  ],
  fire: [
    { h: "The withdrawal rate changes the target a lot", p: [
      "With yearly expenses of ₹6 lakh, a 4% withdrawal rate gives a FIRE number of ₹1.5 crore in today's money, and the example takes about 21 years 2 months to get there. At 3.5% the target rises to about ₹1.71 crore and the time to about 23 years 9 months. At 3% it is ₹2 crore and about 26 years 11 months.",
      "A lower rate is safer if you retire early, because the money has to last longer and Indian inflation has usually been higher than in the US studies behind the 4% rule."
    ] },
    { h: "The levers you control", p: [
      "Raising the monthly investment from ₹50,000 to ₹75,000 cuts the time from about 21 years to about 15 years 3 months. Cutting yearly expenses to ₹5 lakh helps twice: the target falls to ₹1.25 crore, and the time to about 17 years 10 months.",
      "The return is the lever you control least. At 12% the example would take about 16 years 11 months, at 8% about 30 years 4 months. Plan with a cautious return, and treat a better result as an early finish."
    ] },
    { h: "What the FIRE number must cover", ul: [
      "Health insurance and medical costs, which rise with age and are no longer covered by an employer.",
      "Large one-off expenses, such as children's education, a car or home repairs, unless you have set money aside for them separately.",
      "Taxes on withdrawals and on the returns of your corpus.",
      "A cash or debt buffer of a few years' expenses, so you do not have to sell equity during a market fall."
    ] },
    { h: "Variations on FIRE", p: [
      "Not everyone wants to stop working completely. Lean FIRE aims for a frugal lifestyle and a smaller corpus. Fat FIRE aims for a larger one with more spending room. Barista or Coast FIRE means saving enough early that the corpus can grow on its own while part-time or lower-paid work covers your living costs. Even a part-time income of a fraction of your expenses lowers the corpus you need a great deal."
    ] }
  ],
  "profit-loss": [
    { h: "How charges change the result", p: [
      "In the example, buying 100 shares at ₹450 and selling at ₹512.50 makes a gross profit of ₹6,250. At 0.1% charges on both legs, about ₹96 goes in charges and the net profit is about ₹6,154, a return of 13.7%. At 0.5%, charges rise to about ₹481 and the net profit falls to about ₹5,769.",
      "Charges also raise the price at which you break even: about ₹450.90 at 0.1% and about ₹454.52 at 0.5%. On a short trade aiming for a small move, that difference can decide whether you make money at all."
    ] },
    { h: "A loss costs more than the price drop", p: [
      "If the same shares are sold at ₹420, the price difference is a loss of ₹3,000, but charges are still paid, so the net loss is about ₹3,087, or 6.9%. A loss also needs a bigger percentage gain to recover: a 10% fall needs an 11.1% rise to get back, and a 50% fall needs a 100% rise. The Loss Recovery Calculator shows the figure for any loss."
    ] },
    { h: "Looking at return the right way", ul: [
      "Return on investment here is the net profit divided by the buy value, for this one trade.",
      "To compare trades held for different lengths of time, annualise the return with the Stock Return Calculator or the CAGR Calculator.",
      "Track your results across all trades, not just the winners. The Trading Expectancy Calculator shows whether your trading makes money on average.",
      "Keep your contract notes. They are the record for both your actual charges and your tax."
    ] },
    { h: "Tax is not included", p: [
      "Profit from delivery trades is a capital gain, taxed at short-term or long-term rates depending on how long you held the shares. Profit from intraday trades is usually treated as speculative business income. Use the Capital Gains Tax Calculator for an estimate on delivery trades."
    ] }
  ],
  dividend: [
    { h: "Yield on price versus yield on cost", p: [
      "In the example, a dividend of ₹12 a share is a yield of about 2.31% on today's price of ₹520, and about 2.67% on your average cost of ₹450. Yield on cost rises when you bought cheaply or when the company raises its dividend over the years. It describes your own holding, while the yield on price is what a new buyer would get.",
      "After tax at 30%, the ₹2,400 of dividends becomes ₹1,680, a net yield of about 1.87% on your cost. If your income is below the taxable limit, you keep the whole ₹2,400."
    ] },
    { h: "Dates that decide who gets the dividend", p: [
      "A company announces a record date: shareholders on its books on that date receive the dividend. Because trades take time to settle, you must buy the shares before the ex-dividend date to qualify. On the ex-dividend date the share price usually falls by about the dividend amount, so buying just before it to capture the dividend rarely helps, especially after tax and charges."
    ] },
    { h: "A high yield is not always good news", ul: [
      "A yield can be high because the share price has fallen sharply, which may signal trouble in the business.",
      "Check whether the company has paid a steady dividend for several years, and whether its profits and cash flow cover the payout.",
      "A one-off special dividend can make the yield look high for a single year.",
      "Companies that reinvest profit instead of paying it out can grow faster, and their shareholders benefit through the share price instead."
    ] },
    { h: "Tax on dividends", p: [
      "Dividends are added to your income and taxed at your slab rate. The company deducts TDS on dividends above a yearly threshold, and you can claim that TDS against your final tax when you file. If your total income is below the taxable limit, you can submit a declaration to the company so that no TDS is deducted. The Dividend Reinvestment Calculator shows how reinvesting dividends adds to growth."
    ] }
  ],
  "position-size": [
    { h: "How the stop-loss distance sets the size", p: [
      "With ₹5 lakh of capital and 1% risk, you can lose ₹5,000 on the trade. With an entry of ₹250, a stop at ₹240 allows 500 shares. A tighter stop at ₹245 allows 1,000 shares, and a wider stop at ₹225 allows only 200. The money at risk is ₹5,000 in every case; only the number of shares changes.",
      "A very tight stop can hit another limit. With the stop at ₹249, the risk rule alone would allow 5,000 shares, but your capital can buy only 2,000, so the calculator caps the size there. A stop that close is also likely to be triggered by normal price movement."
    ] },
    { h: "Risk : reward and the win rate you need", p: [
      "With a stop at ₹240 and a target of ₹280, you risk ₹10 to make ₹30, a ratio of 1 : 3. You only need to win more than about one trade in four to come out ahead, before charges. With the stop at ₹225, the ratio is 1 : 1.2, and you need to win more than about 45% of trades.",
      "The break-even win rate is 1 ÷ (1 + reward ÷ risk). Use the Trading Expectancy Calculator to check your actual results."
    ] },
    { h: "Choosing a risk percentage", ul: [
      "Many traders risk 0.5% to 2% of capital per trade. At 1%, ten losing trades in a row cost about 10% of capital, which you can recover from. At 5%, the same run costs about 40%.",
      "Lower the risk when you are new, when markets are unusually volatile, or after a run of losses.",
      "Add up the risk across all open trades, not just the new one. Several trades in related stocks can all fall together.",
      "Place the stop where the trade idea is proved wrong, then work out the size. Do not move the stop to fit the size you wanted."
    ] },
    { h: "What can make the loss bigger", p: [
      "A stop-loss is not a guarantee. If a stock opens well below your stop after bad news, the order fills at the lower price and the loss is larger than planned. Charges also add to every loss. Trading is risky, and studies by SEBI have found that most individual traders in derivatives lose money, so keep position sizes small enough that a bad day does not damage your finances."
    ] }
  ]
};
