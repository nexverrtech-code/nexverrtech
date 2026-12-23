/**
 * Card-level industry copy for the homepage: a recognisable moment, and what
 * software would do about it. Full pages are in `industries.ts`.
 */
export const industryStories: Record<string, { name: string; moment: string; answer: string }> = {
  'textile-garments': { name: 'Textile & Garments', moment: 'The buyer wants a status. The fabric is in three different units.', answer: 'Track material, job work and orders by lot, colour and size, with a balance for every unit.' },
  manufacturing: { name: 'Manufacturing', moment: 'The delivery date depends on asking the supervisor.', answer: 'Record each stage where work already pauses, so job status is a screen and not a walk.' },
  agriculture: { name: 'Agriculture', moment: 'Forty farmers are waiting, and the rate has just changed.', answer: 'Weight, grade, deduction and payment in one entry, with a ledger every farmer can trust.' },
  restaurants: { name: 'Restaurants & Hospitality', moment: 'Table six changed the order after it reached the kitchen.', answer: 'One order travels from table to kitchen to bill, with each change visible to everyone.' },
  retail: { name: 'Retail & Supermarkets', moment: 'The computer says twelve. The shelf says none.', answer: 'Billing, purchase and returns move the same stock record, at the speed of the queue.' },
  healthcare: { name: 'Healthcare', moment: 'The patient has been here before. The file has not been found.', answer: 'Appointments, history and billing in one place, opened only by the people who should see them.' },
  education: { name: 'Education', moment: 'It is fee week, and the phone has not stopped ringing.', answer: 'One student record connects admission, attendance, marks and dues, with a view for parents.' },
  'real-estate': { name: 'Construction & Real Estate', moment: 'Cement was delivered to one site and billed to another.', answer: 'Site-wise material, labour and progress, followed by listings and buyer follow-up.' },
  automotive: { name: 'Automotive', moment: 'Which battery fits a 2019 diesel, and is it in stock?', answer: 'Search by vehicle, sell by serial number, and remind the customer before the next failure.' },
  fitness: { name: 'Fitness', moment: 'She stopped coming three weeks ago. Her plan ends today.', answer: 'Attendance, plans and dues together, so the call happens while she is still a member.' },
  photography: { name: 'Photography', moment: 'The best photograph you have ever taken is still loading.', answer: 'Portfolios that open fast, with date enquiries, client galleries and gift orders behind them.' },
  ecommerce: { name: 'E-Commerce', moment: 'Somebody bought the last piece twice.', answer: 'Catalogue, payment and stock that agree with one another, online and at the counter.' },
  logistics: { name: 'Logistics', moment: 'The customer is asking where the vehicle is. So are you.', answer: 'Trips, drivers, costs and proof of delivery recorded on the road and visible in the office.' },
  'wholesale-distribution': { name: 'Wholesale & Distribution', moment: 'The order is ready. The dealer’s last bill is not paid.', answer: 'Dealer pricing, schemes and credit limits checked before the goods leave the godown.' },
  'professional-services': { name: 'Professional Services', moment: 'A good enquiry arrived on Friday. It is now Wednesday.', answer: 'A website that explains your value, and a follow-up system that does not take weekends off.' },
  finance: { name: 'Finance', moment: 'The report is ready, and the numbers have already changed.', answer: 'Structured records, approvals and scheduled reports drawn from live entries.' },
};
