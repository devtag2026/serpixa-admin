/**
 * Users Dummy Data
 * Sample user data for the Users Management page
 */

export const dummyUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: null,
    plan: "Pro",
    planId: "pro",
    status: "active",
    credits: {
      seo: { total: 1000, used: 450, remaining: 550 },
      geo: { total: 500, used: 200, remaining: 300 },
      gbp: { total: 300, used: 120, remaining: 180 },
      ai: { total: 200, used: 80, remaining: 120 }
    },
    accountCreated: new Date("2024-01-15"),
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    subscriptionStatus: "active",
    stripeCustomerId: "cus_abc123",
    stripeSubscriptionId: "sub_xyz789",
    usage: {
      totalAudits: 125,
      seoAudits: 45,
      geoAudits: 20,
      gbpAudits: 12,
      aiGenerations: 48
    },
    performance: {
      avgAuditScore: 87,
      lastAuditDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
    }
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah.smith@example.com",
    avatar: null,
    plan: "Enterprise",
    planId: "enterprise",
    status: "active",
    credits: {
      seo: { total: 5000, used: 3200, remaining: 1800 },
      geo: { total: 2500, used: 1500, remaining: 1000 },
      gbp: { total: 1500, used: 800, remaining: 700 },
      ai: { total: 1000, used: 600, remaining: 400 }
    },
    accountCreated: new Date("2023-11-20"),
    lastLogin: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    subscriptionStatus: "active",
    stripeCustomerId: "cus_def456",
    stripeSubscriptionId: "sub_uvw012",
    usage: {
      totalAudits: 450,
      seoAudits: 180,
      geoAudits: 90,
      gbpAudits: 50,
      aiGenerations: 130
    },
    performance: {
      avgAuditScore: 92,
      lastAuditDate: new Date(Date.now() - 3 * 60 * 60 * 1000) // 3 hours ago
    }
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    avatar: null,
    plan: "Basic",
    planId: "basic",
    status: "trial",
    credits: {
      seo: { total: 100, used: 75, remaining: 25 },
      geo: { total: 50, used: 30, remaining: 20 },
      gbp: { total: 30, used: 15, remaining: 15 },
      ai: { total: 20, used: 10, remaining: 10 }
    },
    accountCreated: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    lastLogin: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    subscriptionStatus: "trial",
    stripeCustomerId: "cus_ghi789",
    stripeSubscriptionId: null,
    trialEndsAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    usage: {
      totalAudits: 12,
      seoAudits: 5,
      geoAudits: 3,
      gbpAudits: 2,
      aiGenerations: 2
    },
    performance: {
      avgAuditScore: 78,
      lastAuditDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
    }
  },
  {
    id: 4,
    name: "Emily Brown",
    email: "emily.brown@example.com",
    avatar: null,
    plan: "Pro",
    planId: "pro",
    status: "suspended",
    credits: {
      seo: { total: 1000, used: 600, remaining: 400 },
      geo: { total: 500, used: 300, remaining: 200 },
      gbp: { total: 300, used: 150, remaining: 150 },
      ai: { total: 200, used: 100, remaining: 100 }
    },
    accountCreated: new Date("2024-02-10"),
    lastLogin: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    subscriptionStatus: "suspended",
    stripeCustomerId: "cus_jkl012",
    stripeSubscriptionId: "sub_rst345",
    suspendedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    usage: {
      totalAudits: 85,
      seoAudits: 35,
      geoAudits: 20,
      gbpAudits: 15,
      aiGenerations: 15
    },
    performance: {
      avgAuditScore: 82,
      lastAuditDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000) // 8 days ago
    }
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.wilson@example.com",
    avatar: null,
    plan: "Basic",
    planId: "basic",
    status: "active",
    credits: {
      seo: { total: 100, used: 45, remaining: 55 },
      geo: { total: 50, used: 20, remaining: 30 },
      gbp: { total: 30, used: 10, remaining: 20 },
      ai: { total: 20, used: 8, remaining: 12 }
    },
    accountCreated: new Date("2024-03-01"),
    lastLogin: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    subscriptionStatus: "active",
    stripeCustomerId: "cus_mno345",
    stripeSubscriptionId: "sub_vwx678",
    usage: {
      totalAudits: 28,
      seoAudits: 12,
      geoAudits: 8,
      gbpAudits: 5,
      aiGenerations: 3
    },
    performance: {
      avgAuditScore: 85,
      lastAuditDate: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    }
  },
  {
    id: 6,
    name: "Lisa Anderson",
    email: "lisa.anderson@example.com",
    avatar: null,
    plan: "Enterprise",
    planId: "enterprise",
    status: "active",
    credits: {
      seo: { total: 5000, used: 2800, remaining: 2200 },
      geo: { total: 2500, used: 1200, remaining: 1300 },
      gbp: { total: 1500, used: 700, remaining: 800 },
      ai: { total: 1000, used: 450, remaining: 550 }
    },
    accountCreated: new Date("2023-09-15"),
    lastLogin: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    subscriptionStatus: "active",
    stripeCustomerId: "cus_pqr678",
    stripeSubscriptionId: "sub_yza901",
    usage: {
      totalAudits: 380,
      seoAudits: 150,
      geoAudits: 80,
      gbpAudits: 60,
      aiGenerations: 90
    },
    performance: {
      avgAuditScore: 89,
      lastAuditDate: new Date(Date.now() - 1 * 60 * 60 * 1000) // 1 hour ago
    }
  },
  {
    id: 7,
    name: "Robert Taylor",
    email: "robert.taylor@example.com",
    avatar: null,
    plan: "Pro",
    planId: "pro",
    status: "active",
    credits: {
      seo: { total: 1000, used: 850, remaining: 150 },
      geo: { total: 500, used: 420, remaining: 80 },
      gbp: { total: 300, used: 250, remaining: 50 },
      ai: { total: 200, used: 180, remaining: 20 }
    },
    accountCreated: new Date("2024-01-25"),
    lastLogin: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    subscriptionStatus: "active",
    stripeCustomerId: "cus_stu901",
    stripeSubscriptionId: "sub_bcd234",
    usage: {
      totalAudits: 95,
      seoAudits: 40,
      geoAudits: 25,
      gbpAudits: 18,
      aiGenerations: 12
    },
    performance: {
      avgAuditScore: 84,
      lastAuditDate: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
    }
  },
  {
    id: 8,
    name: "Jennifer Martinez",
    email: "jennifer.martinez@example.com",
    avatar: null,
    plan: "Basic",
    planId: "basic",
    status: "trial",
    credits: {
      seo: { total: 100, used: 60, remaining: 40 },
      geo: { total: 50, used: 25, remaining: 25 },
      gbp: { total: 30, used: 12, remaining: 18 },
      ai: { total: 20, used: 8, remaining: 12 }
    },
    accountCreated: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    lastLogin: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
    subscriptionStatus: "trial",
    stripeCustomerId: "cus_vwx234",
    stripeSubscriptionId: null,
    trialEndsAt: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
    usage: {
      totalAudits: 8,
      seoAudits: 3,
      geoAudits: 2,
      gbpAudits: 2,
      aiGenerations: 1
    },
    performance: {
      avgAuditScore: 76,
      lastAuditDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
    }
  }
];

// Helper function to get user stats
export const getUserStats = (users) => {
  const total = users.length;
  const active = users.filter(u => u.status === "active").length;
  const suspended = users.filter(u => u.status === "suspended").length;
  const trial = users.filter(u => u.status === "trial").length;
  
  return {
    total,
    active,
    suspended,
    trial
  };
};

// Helper function to format relative time
export const formatRelativeTime = (date) => {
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

