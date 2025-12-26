/**
 * Credit Consumption Dummy Data
 * Contains sample data for 7 days and 1 year (monthly) periods
 * Data includes all 4 audit types: SEO, GEO, GBP, AI
 */

// 7 Days Data (Week)
export const creditConsumption7Days = [
  { day: 'Mon', seo: 1200, geo: 800, gbp: 600, ai: 400 },
  { day: 'Tue', seo: 1500, geo: 950, gbp: 700, ai: 500 },
  { day: 'Wed', seo: 1100, geo: 750, gbp: 550, ai: 350 },
  { day: 'Thu', seo: 1800, geo: 1100, gbp: 850, ai: 600 },
  { day: 'Fri', seo: 1400, geo: 900, gbp: 650, ai: 450 },
  { day: 'Sat', seo: 1600, geo: 1000, gbp: 750, ai: 550 },
  { day: 'Sun', seo: 1300, geo: 850, gbp: 600, ai: 400 },
];

// 1 Year Data (Monthly - 12 months)
export const creditConsumption1Year = [
  { month: 'Jan', seo: 36000, geo: 24000, gbp: 18000, ai: 12000 },
  { month: 'Feb', seo: 42000, geo: 28000, gbp: 21000, ai: 14000 },
  { month: 'Mar', seo: 38000, geo: 25000, gbp: 19000, ai: 13000 },
  { month: 'Apr', seo: 45000, geo: 30000, gbp: 22500, ai: 15000 },
  { month: 'May', seo: 40000, geo: 27000, gbp: 20000, ai: 13500 },
  { month: 'Jun', seo: 48000, geo: 32000, gbp: 24000, ai: 16000 },
  { month: 'Jul', seo: 44000, geo: 29000, gbp: 22000, ai: 14500 },
  { month: 'Aug', seo: 50000, geo: 33000, gbp: 25000, ai: 17000 },
  { month: 'Sep', seo: 46000, geo: 31000, gbp: 23000, ai: 15500 },
  { month: 'Oct', seo: 52000, geo: 35000, gbp: 26000, ai: 17500 },
  { month: 'Nov', seo: 47000, geo: 31500, gbp: 23500, ai: 16000 },
  { month: 'Dec', seo: 54000, geo: 36000, gbp: 27000, ai: 18000 },
];

// Helper function to get data based on period
export const getCreditConsumptionData = (period) => {
  return period === "year" ? creditConsumption1Year : creditConsumption7Days;
};

