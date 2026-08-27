# Tax Return Filing — Concept Portal

An independent hackathon concept for a simpler Indian income-tax citizen journey. It uses **only simulated data** and is not affiliated with any government department or service.

## The problem

Filing is technically digital, but still not understandable for many self-filers. People must translate their own situation into tax concepts, verify records across sources, choose a tax regime, and then interpret what happens after submitting. That knowledge gap can push even capable citizens toward professional help.

## The product

This is a portal-style, citizen-first ITR filing experience. It converts complex tax moments into three things people can act on:

1. **What happened?**
2. **What does it mean for me?**
3. **What do I need to do next?**

The interactive prototype follows a salaried taxpayer with bank interest and investments. It includes:

- a focused personal filing workspace;
- an AI-assisted **Tax Health Check** that finds a simulated bank-interest mismatch and an investment confirmation;
- a transparent Old vs New regime comparison;
- a final, human-reviewable summary;
- simulated submission and verification;
- a post-filing timeline that explains processing, an action-required moment, and a refund outcome;
- an action inbox that separates decisions from simple updates.

## Suggested two-minute demo

**0:00–0:20 — The insight**

Open the **Return centre**. Explain that every return has its own progress, history and version; the citizen can resume a draft or begin a new one without losing work.

**0:20–0:40 — Documents and filing workspace**

Open **Documents**, select **Use sample documents**, then continue to the **Filing workspace**. Show the four citizen-facing sections: personal details, income, deductions and workspace summary. The system hides irrelevant tax schedules until they are needed.

**0:40–1:05 — Tax Health Check**

Open **Tax Health Check**. Confirm the ₹18,400 bank-interest record, expand and confirm the investment gain, and show the score moving from 82 to 100. Point out that the AI explains and prioritises; it does not decide for the user.

**1:05–1:25 — Decision and review**

Open **Your return**, compare the tax regimes, and choose one. Run the final check and show the clear, reviewable summary.

**1:25–1:45 — After filing**

Submit the simulated return. On **After filing**, use “Show next moment” to demonstrate the difference between a status and an explanation: processing, an action-required mismatch, then a refund outcome.

**1:45–2:00 — Responsible scale**

Open **Tax inbox**. Close with the model: consented records are reconciled safely, AI turns events into plain language and draft actions, and every decision remains with the citizen. No live government system, real tax data, payment, OTP, or filing is used in this prototype.

## Project summary (under 250 words)

Tax Return Filing is an independent portal-style prototype that redesigns the citizen experience around income-tax filing, with special focus on the uncertainty that follows submission. Rather than asking citizens to navigate forms, schedules and tax jargon, it presents a personalised set of decisions: what needs attention, why it matters, and what to do next.

The prototype follows a salaried self-filer with bank interest and a mutual-fund sale. Its Tax Health Check compares simulated records, detects a ₹6,400 difference, explains it in plain language and lets the citizen confirm the correct amount. It then presents a transparent tax-regime comparison, a clear final review, simulated filing and verification, and an after-filing timeline that turns confusing statuses into meaningful updates. The Tax Inbox keeps action-required moments separate from routine progress.

The prototype is deliberately not positioned as a replacement for tax professionals or an automated tax decision-maker. AI is used as a safe explanation and workflow layer: it reconciles consented information, prioritises relevant differences, translates technical language and prepares reviewable next steps. The citizen remains in control. All people, amounts, records and outcomes are fictional; no government identity, logo, personal information, payment, OTP or live system is used.

## Files

- `index.html` — the interactive prototype
- `styles.css` — responsive visual system
- `app.js` — stateful demo interactions

Open `index.html` in a browser, or serve this folder with any simple static web server.
