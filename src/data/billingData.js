/**
 * Billing & Subscriptions Dummy Data
 * Sample subscription data for the Billing Management page
 */

export const dummySubscriptions = [
  {
    id: 1,
    userId: "user_1",
    userName: "John Doe",
    userEmail: "john.doe@example.com",
    planName: "Pro",
    planId: "pro",
    status: "active",
    billingPeriod: "monthly",
    price: 99.00,
    currency: "USD",
    stripeCustomerId: "cus_abc123",
    stripeSubscriptionId: "sub_xyz789",
    currentPeriodStart: new Date("2024-12-01"),
    currentPeriodEnd: new Date("2025-01-01"),
    trialEnd: null,
    cancelAtPeriodEnd: false,
    canceledAt: null,
    createdAt: new Date("2024-01-15"),
    lastPaymentDate: new Date("2024-12-01"),
    lastPaymentAmount: 99.00,
    nextPaymentDate: new Date("2025-01-01"),
    totalRevenue: 1188.00,
    failedPayments: 0,
    addOnPurchases: [
      { type: "seo_credits", amount: 1000, date: new Date("2024-11-15"), price: 29.00 }
    ]
  },
  {
    id: 2,
    userId: "user_2",
    userName: "Sarah Smith",
    userEmail: "sarah.smith@example.com",
    planName: "Enterprise",
    planId: "enterprise",
    status: "active",
    billingPeriod: "yearly",
    price: 299.00,
    currency: "USD",
    stripeCustomerId: "cus_def456",
    stripeSubscriptionId: "sub_uvw012",
    currentPeriodStart: new Date("2024-06-01"),
    currentPeriodEnd: new Date("2025-06-01"),
    trialEnd: null,
    cancelAtPeriodEnd: false,
    canceledAt: null,
    createdAt: new Date("2023-11-20"),
    lastPaymentDate: new Date("2024-06-01"),
    lastPaymentAmount: 299.00,
    nextPaymentDate: new Date("2025-06-01"),
    totalRevenue: 897.00,
    failedPayments: 0,
    addOnPurchases: []
  },
  {
    id: 3,
    userId: "user_3",
    userName: "Mike Johnson",
    userEmail: "mike.johnson@example.com",
    planName: "Basic",
    planId: "basic",
    status: "trial",
    billingPeriod: "monthly",
    price: 29.00,
    currency: "USD",
    stripeCustomerId: "cus_ghi789",
    stripeSubscriptionId: null,
    currentPeriodStart: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    currentPeriodEnd: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    trialEnd: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    cancelAtPeriodEnd: false,
    canceledAt: null,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    lastPaymentDate: null,
    lastPaymentAmount: 0,
    nextPaymentDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    totalRevenue: 0,
    failedPayments: 0,
    addOnPurchases: []
  },
  {
    id: 4,
    userId: "user_4",
    userName: "Emily Brown",
    userEmail: "emily.brown@example.com",
    planName: "Pro",
    planId: "pro",
    status: "past_due",
    billingPeriod: "monthly",
    price: 99.00,
    currency: "USD",
    stripeCustomerId: "cus_jkl012",
    stripeSubscriptionId: "sub_rst345",
    currentPeriodStart: new Date("2024-11-01"),
    currentPeriodEnd: new Date("2024-12-01"),
    trialEnd: null,
    cancelAtPeriodEnd: false,
    canceledAt: null,
    createdAt: new Date("2024-02-10"),
    lastPaymentDate: new Date("2024-11-01"),
    lastPaymentAmount: 99.00,
    nextPaymentDate: new Date("2024-12-01"),
    totalRevenue: 891.00,
    failedPayments: 1,
    lastFailedPaymentDate: new Date("2024-12-01"),
    addOnPurchases: []
  },
  {
    id: 5,
    userId: "user_5",
    userName: "David Wilson",
    userEmail: "david.wilson@example.com",
    planName: "Basic",
    planId: "basic",
    status: "active",
    billingPeriod: "monthly",
    price: 29.00,
    currency: "USD",
    stripeCustomerId: "cus_mno345",
    stripeSubscriptionId: "sub_vwx678",
    currentPeriodStart: new Date("2024-12-01"),
    currentPeriodEnd: new Date("2025-01-01"),
    trialEnd: null,
    cancelAtPeriodEnd: true,
    canceledAt: new Date("2024-11-25"),
    createdAt: new Date("2024-03-01"),
    lastPaymentDate: new Date("2024-12-01"),
    lastPaymentAmount: 29.00,
    nextPaymentDate: new Date("2025-01-01"),
    totalRevenue: 261.00,
    failedPayments: 0,
    addOnPurchases: [
      { type: "geo_credits", amount: 500, date: new Date("2024-11-20"), price: 19.00 },
      { type: "ai_credits", amount: 200, date: new Date("2024-12-05"), price: 15.00 }
    ]
  },
  {
    id: 6,
    userId: "user_6",
    userName: "Lisa Anderson",
    userEmail: "lisa.anderson@example.com",
    planName: "Enterprise",
    planId: "enterprise",
    status: "active",
    billingPeriod: "yearly",
    price: 299.00,
    currency: "USD",
    stripeCustomerId: "cus_pqr678",
    stripeSubscriptionId: "sub_yza901",
    currentPeriodStart: new Date("2024-09-15"),
    currentPeriodEnd: new Date("2025-09-15"),
    trialEnd: null,
    cancelAtPeriodEnd: false,
    canceledAt: null,
    createdAt: new Date("2023-09-15"),
    lastPaymentDate: new Date("2024-09-15"),
    lastPaymentAmount: 299.00,
    nextPaymentDate: new Date("2025-09-15"),
    totalRevenue: 897.00,
    failedPayments: 0,
    addOnPurchases: [
      { type: "seo_credits", amount: 2000, date: new Date("2024-10-10"), price: 49.00 },
      { type: "gbp_credits", amount: 1000, date: new Date("2024-11-15"), price: 39.00 }
    ]
  },
  {
    id: 7,
    userId: "user_7",
    userName: "Robert Taylor",
    userEmail: "robert.taylor@example.com",
    planName: "Pro",
    planId: "pro",
    status: "canceled",
    billingPeriod: "monthly",
    price: 99.00,
    currency: "USD",
    stripeCustomerId: "cus_stu901",
    stripeSubscriptionId: "sub_bcd234",
    currentPeriodStart: new Date("2024-10-01"),
    currentPeriodEnd: new Date("2024-11-01"),
    trialEnd: null,
    cancelAtPeriodEnd: false,
    canceledAt: new Date("2024-11-01"),
    createdAt: new Date("2024-01-25"),
    lastPaymentDate: new Date("2024-10-01"),
    lastPaymentAmount: 99.00,
    nextPaymentDate: null,
    totalRevenue: 891.00,
    failedPayments: 0,
    addOnPurchases: []
  },
  {
    id: 8,
    userId: "user_8",
    userName: "Jennifer Martinez",
    userEmail: "jennifer.martinez@example.com",
    planName: "Basic",
    planId: "basic",
    status: "unpaid",
    billingPeriod: "monthly",
    price: 29.00,
    currency: "USD",
    stripeCustomerId: "cus_vwx234",
    stripeSubscriptionId: "sub_efg567",
    currentPeriodStart: new Date("2024-11-01"),
    currentPeriodEnd: new Date("2024-12-01"),
    trialEnd: null,
    cancelAtPeriodEnd: false,
    canceledAt: null,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    lastPaymentDate: new Date("2024-11-01"),
    lastPaymentAmount: 29.00,
    nextPaymentDate: new Date("2024-12-01"),
    totalRevenue: 29.00,
    failedPayments: 2,
    lastFailedPaymentDate: new Date("2024-12-01"),
    addOnPurchases: []
  }
];

// Helper function to get subscription stats
export const getSubscriptionStats = (subscriptions) => {
  const total = subscriptions.length;
  const active = subscriptions.filter(s => s.status === "active").length;
  const pastDue = subscriptions.filter(s => s.status === "past_due").length;
  const trial = subscriptions.filter(s => s.status === "trial").length;
  const canceled = subscriptions.filter(s => s.status === "canceled").length;
  const totalRevenue = subscriptions.reduce((sum, s) => sum + (s.totalRevenue || 0), 0);
  const failedPayments = subscriptions.reduce((sum, s) => sum + (s.failedPayments || 0), 0);
  
  return {
    total,
    active,
    pastDue,
    trial,
    canceled,
    totalRevenue,
    failedPayments
  };
};

// Helper function to format currency
// Converts from cents to dollars before formatting
export const formatCurrency = (amount, currency = "USD") => {
  if (!amount && amount !== 0) return "$0.00";
  // Convert from cents to dollars
  const dollars = amount / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(dollars);
};

// Helper function to format date
export const formatDate = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
};

// Helper function to format relative time
export const formatRelativeTime = (date) => {
  if (!date) return "N/A";
  try {
    const now = new Date();
    const time = new Date(date);
    const diffInSeconds = Math.floor((now - time) / 1000);
    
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
  } catch (error) {
    return "N/A";
  }
};


