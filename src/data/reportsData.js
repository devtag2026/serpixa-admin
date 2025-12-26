/**
 * Reports Dummy Data
 * Sample analytics and reporting data for the Reports page
 */

// Most active users data
export const activeUsers = [
  {
    userId: 2,
    userName: "Sarah Smith",
    userEmail: "sarah.smith@example.com",
    plan: "Enterprise",
    planId: "enterprise",
    totalAudits: 450,
    seoAudits: 180,
    geoAudits: 90,
    gbpAudits: 50,
    aiGenerations: 130,
    lastActivity: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    totalCreditsUsed: 4500
  },
  {
    userId: 6,
    userName: "Lisa Anderson",
    userEmail: "lisa.anderson@example.com",
    plan: "Enterprise",
    planId: "enterprise",
    totalAudits: 380,
    seoAudits: 150,
    geoAudits: 80,
    gbpAudits: 60,
    aiGenerations: 90,
    lastActivity: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    totalCreditsUsed: 3800
  },
  {
    userId: 1,
    userName: "John Doe",
    userEmail: "john.doe@example.com",
    plan: "Pro",
    planId: "pro",
    totalAudits: 125,
    seoAudits: 45,
    geoAudits: 20,
    gbpAudits: 12,
    aiGenerations: 48,
    lastActivity: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    totalCreditsUsed: 1250
  },
  {
    userId: 7,
    userName: "Robert Taylor",
    userEmail: "robert.taylor@example.com",
    plan: "Pro",
    planId: "pro",
    totalAudits: 95,
    seoAudits: 40,
    geoAudits: 25,
    gbpAudits: 18,
    aiGenerations: 12,
    lastActivity: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    totalCreditsUsed: 950
  },
  {
    userId: 4,
    userName: "Emily Brown",
    userEmail: "emily.brown@example.com",
    plan: "Pro",
    planId: "pro",
    totalAudits: 85,
    seoAudits: 35,
    geoAudits: 20,
    gbpAudits: 15,
    aiGenerations: 15,
    lastActivity: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    totalCreditsUsed: 850
  },
  {
    userId: 5,
    userName: "David Wilson",
    userEmail: "david.wilson@example.com",
    plan: "Basic",
    planId: "basic",
    totalAudits: 28,
    seoAudits: 12,
    geoAudits: 8,
    gbpAudits: 5,
    aiGenerations: 3,
    lastActivity: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    totalCreditsUsed: 280
  }
];

// Plan usage statistics
export const planUsage = [
  {
    planId: "enterprise",
    planName: "Enterprise",
    totalUsers: 2,
    activeUsers: 2,
    totalAudits: 830,
    totalRevenue: 5980.00,
    avgAuditsPerUser: 415,
    growth: 25.5
  },
  {
    planId: "pro",
    planName: "Pro",
    totalUsers: 3,
    activeUsers: 3,
    totalAudits: 305,
    totalRevenue: 297.00,
    avgAuditsPerUser: 101.67,
    growth: 18.3
  },
  {
    planId: "basic",
    planName: "Basic",
    totalUsers: 2,
    activeUsers: 1,
    totalAudits: 40,
    totalRevenue: 58.00,
    avgAuditsPerUser: 20,
    growth: 12.7
  }
];

// AI Content Generation Metrics
export const aiContentMetrics = {
  totalGenerations: 388,
  thisMonth: 156,
  lastMonth: 132,
  growth: 18.2,
  avgPerUser: 64.67,
  topContentTypes: [
    { type: "Meta Tags", count: 145, percentage: 37.4 },
    { type: "Headings", count: 98, percentage: 25.3 },
    { type: "FAQ Sections", count: 87, percentage: 22.4 },
    { type: "CTAs", count: 58, percentage: 15.0 }
  ],
  monthlyData: [
    { month: "Jan", generations: 45 },
    { month: "Feb", generations: 52 },
    { month: "Mar", generations: 48 },
    { month: "Apr", generations: 61 },
    { month: "May", generations: 55 },
    { month: "Jun", generations: 68 },
    { month: "Jul", generations: 72 },
    { month: "Aug", generations: 78 },
    { month: "Sep", generations: 85 },
    { month: "Oct", generations: 92 },
    { month: "Nov", generations: 108 },
    { month: "Dec", generations: 156 }
  ]
};

// Audit completion data for charts
export const auditCompletionData = {
  daily: [
    { date: "Mon", seo: 12, geo: 8, gbp: 5, ai: 15 },
    { date: "Tue", seo: 18, geo: 12, gbp: 8, ai: 22 },
    { date: "Wed", seo: 15, geo: 10, gbp: 6, ai: 18 },
    { date: "Thu", seo: 22, geo: 15, gbp: 10, ai: 28 },
    { date: "Fri", seo: 20, geo: 13, gbp: 9, ai: 25 },
    { date: "Sat", seo: 10, geo: 6, gbp: 4, ai: 12 },
    { date: "Sun", seo: 8, geo: 5, gbp: 3, ai: 10 }
  ],
  monthly: [
    { month: "Jan", seo: 320, geo: 210, gbp: 140, ai: 450 },
    { month: "Feb", seo: 380, geo: 250, gbp: 165, ai: 520 },
    { month: "Mar", seo: 350, geo: 230, gbp: 155, ai: 480 },
    { month: "Apr", seo: 420, geo: 280, gbp: 185, ai: 610 },
    { month: "May", seo: 390, geo: 260, gbp: 175, ai: 550 },
    { month: "Jun", seo: 480, geo: 320, gbp: 210, ai: 680 },
    { month: "Jul", seo: 520, geo: 350, gbp: 230, ai: 720 },
    { month: "Aug", seo: 560, geo: 380, gbp: 250, ai: 780 },
    { month: "Sep", seo: 600, geo: 400, gbp: 270, ai: 850 },
    { month: "Oct", seo: 650, geo: 430, gbp: 290, ai: 920 },
    { month: "Nov", seo: 720, geo: 480, gbp: 320, ai: 1080 },
    { month: "Dec", seo: 800, geo: 530, gbp: 350, ai: 1560 }
  ]
};

// Overall platform statistics
export const platformStats = {
  totalAudits: 1175,
  totalAuditsThisMonth: 800,
  totalAuditsLastMonth: 720,
  auditGrowth: 11.1,
  totalUsers: 8,
  activeUsers: 6,
  totalRevenue: 6335.00,
  revenueThisMonth: 297.00,
  revenueLastMonth: 297.00,
  revenueGrowth: 0,
  avgAuditScore: 85.5,
  completionRate: 98.2
};

// Helper function to format relative time
export const formatRelativeTime = (date) => {
  if (!date) return "N/A";
  
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) {
    return "Just now";
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes}m ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours}h ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days}d ago`;
  }
};

// Helper function to format currency
export const formatCurrency = (amount, currency = "USD") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
  }).format(amount);
};

