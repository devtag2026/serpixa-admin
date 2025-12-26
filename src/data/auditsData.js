/**
 * Audits Dummy Data
 * Sample audit data for the Audit Overview page
 */

export const dummyAudits = [
  {
    id: 1,
    type: "seo",
    typeLabel: "SEO Audit",
    userId: 1,
    userName: "John Doe",
    userEmail: "john.doe@example.com",
    url: "https://example.com",
    keyword: "digital marketing",
    locale: "en",
    score: 87,
    status: "completed",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    recommendations: [
      { priority: "critical", category: "Technical SEO", issue: "Missing meta description", action: "Add meta description", impact: "high", effort: "easy" },
      { priority: "high", category: "On-Page", issue: "Title tag too long", action: "Shorten title tag", impact: "high", effort: "easy" },
      { priority: "medium", category: "Content", issue: "Low keyword density", action: "Increase keyword usage", impact: "medium", effort: "moderate" }
    ],
    competitors: [
      { position: 1, title: "Digital Marketing Agency", url: "https://competitor1.com", domain: "competitor1.com" },
      { position: 2, title: "Marketing Solutions", url: "https://competitor2.com", domain: "competitor2.com" }
    ],
    reportUrl: "/reports/seo-audit-1.pdf"
  },
  {
    id: 2,
    type: "geo",
    typeLabel: "GEO Audit",
    userId: 2,
    userName: "Sarah Smith",
    userEmail: "sarah.smith@example.com",
    businessName: "Smith's Restaurant",
    location: "New York, NY, USA",
    keyword: "italian restaurant",
    locale: "en",
    localVisibilityScore: 92,
    status: "completed",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    completedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    recommendations: [
      { priority: "high", category: "Citations", issue: "Missing Yelp listing", action: "Create Yelp business listing", impact: "high", effort: "easy" },
      { priority: "medium", category: "NAP", issue: "Inconsistent phone number", action: "Update phone number across all listings", impact: "medium", effort: "moderate" }
    ],
    competitors: [
      { position: 1, name: "Mario's Italian", address: "123 Main St", rating: 4.8, reviews: 245 },
      { position: 2, name: "Bella Italia", address: "456 Oak Ave", rating: 4.6, reviews: 189 }
    ],
    reportUrl: "/reports/geo-audit-2.pdf"
  },
  {
    id: 3,
    type: "gbp",
    typeLabel: "GBP Audit",
    userId: 3,
    userName: "Mike Johnson",
    userEmail: "mike.johnson@example.com",
    businessName: "Johnson Plumbing",
    location: "Los Angeles, CA, USA",
    gbpLink: "https://business.google.com/profile/johnson-plumbing",
    locale: "en",
    score: 78,
    status: "completed",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "critical", category: "Profile Completeness", issue: "Missing business hours", action: "Add business hours", impact: "high", effort: "easy" },
      { priority: "high", category: "Photos", issue: "No photos uploaded", action: "Upload business photos", impact: "high", effort: "easy" },
      { priority: "medium", category: "Description", issue: "Description too short", action: "Expand business description", impact: "medium", effort: "moderate" }
    ],
    reportUrl: "/reports/gbp-audit-3.pdf"
  },
  {
    id: 4,
    type: "seo",
    typeLabel: "SEO Audit",
    userId: 1,
    userName: "John Doe",
    userEmail: "john.doe@example.com",
    url: "https://example.com/blog",
    keyword: "content marketing",
    locale: "en",
    score: 91,
    status: "completed",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "low", category: "Performance", issue: "Page load time could be improved", action: "Optimize images", impact: "low", effort: "moderate" }
    ],
    competitors: [],
    reportUrl: "/reports/seo-audit-4.pdf"
  },
  {
    id: 5,
    type: "geo",
    typeLabel: "GEO Audit",
    userId: 5,
    userName: "David Wilson",
    userEmail: "david.wilson@example.com",
    businessName: "Wilson Law Firm",
    location: "Chicago, IL, USA",
    keyword: "personal injury lawyer",
    locale: "en",
    localVisibilityScore: 85,
    status: "completed",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    completedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "high", category: "Reviews", issue: "Low review count", action: "Encourage customer reviews", impact: "high", effort: "moderate" },
      { priority: "medium", category: "Citations", issue: "Missing directory listings", action: "Submit to local directories", impact: "medium", effort: "moderate" }
    ],
    competitors: [
      { position: 1, name: "Legal Experts", address: "789 State St", rating: 4.9, reviews: 512 },
      { position: 2, name: "Justice Law Group", address: "321 Court Ave", rating: 4.7, reviews: 398 }
    ],
    reportUrl: "/reports/geo-audit-5.pdf"
  },
  {
    id: 6,
    type: "gbp",
    typeLabel: "GBP Audit",
    userId: 6,
    userName: "Lisa Anderson",
    userEmail: "lisa.anderson@example.com",
    businessName: "Anderson Fitness Center",
    location: "Miami, FL, USA",
    gbpLink: "https://business.google.com/profile/anderson-fitness",
    locale: "en",
    score: 95,
    status: "completed",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
    completedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "low", category: "Posts", issue: "Inactive posting", action: "Post regularly", impact: "low", effort: "easy" }
    ],
    reportUrl: "/reports/gbp-audit-6.pdf"
  },
  {
    id: 7,
    type: "seo",
    typeLabel: "SEO Audit",
    userId: 2,
    userName: "Sarah Smith",
    userEmail: "sarah.smith@example.com",
    url: "https://sarahsrestaurant.com",
    keyword: "best restaurant",
    locale: "en",
    score: 82,
    status: "completed",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    completedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "critical", category: "Technical SEO", issue: "No SSL certificate", action: "Install SSL certificate", impact: "high", effort: "moderate" },
      { priority: "high", category: "Mobile", issue: "Not mobile-friendly", action: "Implement responsive design", impact: "high", effort: "difficult" }
    ],
    competitors: [
      { position: 1, title: "Top Restaurants", url: "https://toprestaurants.com", domain: "toprestaurants.com" }
    ],
    reportUrl: "/reports/seo-audit-7.pdf"
  },
  {
    id: 8,
    type: "geo",
    typeLabel: "GEO Audit",
    userId: 7,
    userName: "Robert Taylor",
    userEmail: "robert.taylor@example.com",
    businessName: "Taylor Auto Repair",
    location: "Seattle, WA, USA",
    keyword: "auto repair shop",
    locale: "en",
    localVisibilityScore: 88,
    status: "completed",
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
    completedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "medium", category: "NAP", issue: "Address inconsistency", action: "Standardize address format", impact: "medium", effort: "easy" }
    ],
    competitors: [
      { position: 1, name: "Quick Fix Auto", address: "555 Mechanic Blvd", rating: 4.8, reviews: 234 },
      { position: 2, name: "Pro Auto Service", address: "777 Car St", rating: 4.5, reviews: 167 }
    ],
    reportUrl: "/reports/geo-audit-8.pdf"
  },
  {
    id: 9,
    type: "gbp",
    typeLabel: "GBP Audit",
    userId: 4,
    userName: "Emily Brown",
    userEmail: "emily.brown@example.com",
    businessName: "Brown Photography Studio",
    location: "Austin, TX, USA",
    gbpLink: "https://business.google.com/profile/brown-photography",
    locale: "en",
    score: 72,
    status: "pending",
    createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    completedAt: null,
    recommendations: [],
    reportUrl: null
  },
  {
    id: 10,
    type: "seo",
    typeLabel: "SEO Audit",
    userId: 6,
    userName: "Lisa Anderson",
    userEmail: "lisa.anderson@example.com",
    url: "https://andersonfitness.com",
    keyword: "gym near me",
    locale: "en",
    score: 89,
    status: "completed",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
    completedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "high", category: "Content", issue: "Thin content", action: "Add more detailed content", impact: "high", effort: "moderate" }
    ],
    competitors: [],
    reportUrl: "/reports/seo-audit-10.pdf"
  },
  {
    id: 11,
    type: "geo",
    typeLabel: "GEO Audit",
    userId: 1,
    userName: "John Doe",
    userEmail: "john.doe@example.com",
    businessName: "Doe Consulting",
    location: "Boston, MA, USA",
    keyword: "business consultant",
    locale: "en",
    localVisibilityScore: 79,
    status: "completed",
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000), // 12 days ago
    completedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "critical", category: "NAP", issue: "Phone number missing", action: "Add phone number to all listings", impact: "high", effort: "easy" },
      { priority: "high", category: "Citations", issue: "Low citation count", action: "Build more citations", impact: "high", effort: "moderate" }
    ],
    competitors: [
      { position: 1, name: "Expert Consultants", address: "999 Business Way", rating: 4.9, reviews: 456 }
    ],
    reportUrl: "/reports/geo-audit-11.pdf"
  },
  {
    id: 12,
    type: "gbp",
    typeLabel: "GBP Audit",
    userId: 2,
    userName: "Sarah Smith",
    userEmail: "sarah.smith@example.com",
    businessName: "Smith's Restaurant",
    location: "New York, NY, USA",
    gbpLink: "https://business.google.com/profile/smiths-restaurant",
    locale: "en",
    score: 86,
    status: "completed",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
    completedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    recommendations: [
      { priority: "medium", category: "Attributes", issue: "Missing business attributes", action: "Add business attributes", impact: "medium", effort: "easy" }
    ],
    reportUrl: "/reports/gbp-audit-12.pdf"
  }
];

// Helper function to get audit stats
export const getAuditStats = (audits) => {
  const total = audits.length;
  const seo = audits.filter(a => a.type === "seo").length;
  const geo = audits.filter(a => a.type === "geo").length;
  const gbp = audits.filter(a => a.type === "gbp").length;
  const completed = audits.filter(a => a.status === "completed").length;
  const pending = audits.filter(a => a.status === "pending").length;
  const failed = audits.filter(a => a.status === "failed").length;
  
  // Calculate average scores
  const seoScores = audits.filter(a => a.type === "seo" && a.status === "completed" && a.score).map(a => a.score);
  const geoVisibilityScores = audits.filter(a => a.type === "geo" && a.status === "completed" && a.localVisibilityScore).map(a => a.localVisibilityScore);
  const gbpScores = audits.filter(a => a.type === "gbp" && a.status === "completed" && a.score).map(a => a.score);
  
  const avgSeoScore = seoScores.length > 0 ? Math.round(seoScores.reduce((a, b) => a + b, 0) / seoScores.length) : 0;
  const avgGeoScore = geoVisibilityScores.length > 0 ? Math.round(geoVisibilityScores.reduce((a, b) => a + b, 0) / geoVisibilityScores.length) : 0;
  const avgGbpScore = gbpScores.length > 0 ? Math.round(gbpScores.reduce((a, b) => a + b, 0) / gbpScores.length) : 0;
  
  return {
    total,
    seo,
    geo,
    gbp,
    completed,
    pending,
    failed,
    avgSeoScore,
    avgGeoScore,
    avgGbpScore
  };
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

// Helper function to format date
export const formatDate = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

