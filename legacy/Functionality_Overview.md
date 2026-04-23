# SalesBoost AI - Functional Overview

This document outlines the purpose and functionality of every major component and module built into the SalesBoost AI frontend.

## 1. Authentication (Login / Logout)
- **Functionality**: Secures the platform. It provides a simple layer that restricts access to the application’s modules until an authorized user provides their email and password.
- **Value**: Ensures that sensitive business data (such as sales metrics and customer information) is kept private and secure.

## 2. Dashboard
- **Functionality**: The central hub that gives a quick, high-level summary of the business's current state. It displays four core KPIs: Total Sales, Total Customers, Churn Risk percentage, and Active Marketing Campaigns, alongside a visualization tracking overall "Sales Activity".
- **Value**: Gives the business owner a "glance-and-go" understanding of their operations without needing to dig through complex reports.

## 3. Customer Management
- **Functionality**: A database interface where business owners can search, filter, and review their customer base. It categorizes users dynamically into segments such as "Loyal", "New Segment", and "At Risk".
- **Value**: Allows businesses to quickly identify exactly who is buying from them, target VIPs, and understand their buyer demographics.

## 4. Product Management
- **Functionality**: Shows an inventory view that highlights the absolute "Best Selling Items" based on units sold and total revenue. It also features a full catalog list indicating the stock level and price for each item.
- **Value**: Helps store owners understand which products are driving revenue and which products need to be restocked.

## 5. Sales Analysis
- **Functionality**: A deep-dive reporting tool focusing exclusively on financial metrics. Features an interactive bar chart showcasing Revenue vs. Cost, which can be toggled by Daily, Monthly, and Yearly intervals.
- **Value**: Empowers detailed financial planning and helps track profit margins over long stretches of time.

---

## AI & Data Science Modules

## 6. AI Chatbot
- **Functionality**: A conversational interface designed to act as an automated data assistant for the business owner. You can type prompts to the bot, and it will analyze your store's data to give answers or suggest strategies (e.g., automatically drafting a re-engagement email for inactive users).
- **Value**: democratizes complex data analysis; instead of building a report, the owner can simply *ask* the AI for insights and immediate actionable tasks.

## 7. Recommendation System
- **Functionality**: A predictive engine that analyzes user purchasing behaviors and browsing patterns to suggest what products customers are highly likely to buy together. It shows a "Model Confidence" score and identifies the target demographic for each recommendation.
- **Value**: Drives new cross-selling opportunities implicitly. The system does the thinking to surface high-converting product pairings, rather than relying on the owner to guess what products might sell well together.

## 8. Churn Prediction
- **Functionality**: Identifies which customers are mathematically the most likely to stop buying from the store. It lists the customer name, their exact "Churn Risk Probability" percentage, the primary reason (e.g., "declining session time"), and the revenue at risk.
- **Value**: Allows a business to switch from a "reactive" model to a "proactive" one. Before losing a customer essentially forever, the business can click "Send Offer" to re-engage them through targeted compensation.

---

## Growth & Configuration 

## 9. Marketing Automation
- **Functionality**: A control panel for all active customer outreach campaigns. It displays metrics for things like "Summer Clearance Targets" and automated "Win-Back Flows," showing live open rates, click rates, and recovered revenue.
- **Value**: Closes the loop from the AI insights by proving how successful the actual communication with the customers has been.

## 10. Settings
- **Functionality**: Allows the user to change their profile details and heavily configure the system's "AI Preferences." Users can permit the AI to automatically analyze reports every Monday or authorize the AI to proactively draft marketing campaigns on the owner's behalf.
- **Value**: Keeps the app personalized while allowing the user to dictate exactly how much autonomy the artificially intelligent elements have over the business.
