/**
 * Notifications Dummy Data
 * Sample email log data for the Notifications & Email Logs page
 */

export const emailLogs = [
  {
    id: 1,
    type: "welcome",
    typeLabel: "Welcome Email",
    recipient: "john.doe@example.com",
    recipientName: "John Doe",
    subject: "Welcome to Serpixa!",
    status: "sent",
    sentAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    deliveredAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 1000), // 5 seconds after sent
    openedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    clickedAt: null,
    provider: "sendgrid",
    messageId: "msg_abc123",
    templateId: "welcome_email_v1"
  },
  {
    id: 2,
    type: "renewal",
    typeLabel: "Renewal Reminder",
    recipient: "sarah.smith@example.com",
    recipientName: "Sarah Smith",
    subject: "Your subscription is renewing soon",
    status: "sent",
    sentAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    deliveredAt: new Date(Date.now() - 5 * 60 * 60 * 1000 + 3 * 1000),
    openedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    clickedAt: new Date(Date.now() - 4 * 60 * 60 * 1000 + 2 * 60 * 1000), // 2 minutes after opened
    provider: "sendgrid",
    messageId: "msg_def456",
    templateId: "renewal_reminder_v1",
    metadata: {
      subscriptionId: "sub_xyz789",
      renewalDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    }
  },
  {
    id: 3,
    type: "low_credits",
    typeLabel: "Low Credits Warning",
    recipient: "mike.johnson@example.com",
    recipientName: "Mike Johnson",
    subject: "Your credits are running low",
    status: "sent",
    sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    deliveredAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 2 * 1000),
    openedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000), // 30 minutes after sent
    clickedAt: null,
    provider: "sendgrid",
    messageId: "msg_ghi789",
    templateId: "low_credits_warning_v1",
    metadata: {
      remainingCredits: 25,
      creditType: "seo"
    }
  },
  {
    id: 4,
    type: "audit_completed",
    typeLabel: "Audit Completed",
    recipient: "john.doe@example.com",
    recipientName: "John Doe",
    subject: "Your SEO audit is ready!",
    status: "sent",
    sentAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    deliveredAt: new Date(Date.now() - 3 * 60 * 60 * 1000 + 1 * 1000),
    openedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    clickedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 60 * 1000), // 5 minutes after opened
    provider: "sendgrid",
    messageId: "msg_jkl012",
    templateId: "audit_completed_v1",
    metadata: {
      auditId: 1,
      auditType: "seo",
      auditScore: 87
    }
  },
  {
    id: 5,
    type: "welcome",
    typeLabel: "Welcome Email",
    recipient: "david.wilson@example.com",
    recipientName: "David Wilson",
    subject: "Welcome to Serpixa!",
    status: "sent",
    sentAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    deliveredAt: new Date(Date.now() - 6 * 60 * 60 * 1000 + 4 * 1000),
    openedAt: null,
    clickedAt: null,
    provider: "sendgrid",
    messageId: "msg_mno345",
    templateId: "welcome_email_v1"
  },
  {
    id: 6,
    type: "renewal",
    typeLabel: "Renewal Reminder",
    recipient: "lisa.anderson@example.com",
    recipientName: "Lisa Anderson",
    subject: "Your subscription is renewing soon",
    status: "sent",
    sentAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
    deliveredAt: new Date(Date.now() - 12 * 60 * 60 * 1000 + 2 * 1000),
    openedAt: new Date(Date.now() - 11 * 60 * 60 * 1000), // 11 hours ago
    clickedAt: null,
    provider: "sendgrid",
    messageId: "msg_pqr678",
    templateId: "renewal_reminder_v1",
    metadata: {
      subscriptionId: "sub_uvw012",
      renewalDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
    }
  },
  {
    id: 7,
    type: "low_credits",
    typeLabel: "Low Credits Warning",
    recipient: "robert.taylor@example.com",
    recipientName: "Robert Taylor",
    subject: "Your credits are running low",
    status: "sent",
    sentAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    deliveredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 3 * 1000),
    openedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000), // 1 hour after sent
    clickedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000 + 10 * 60 * 1000), // 10 minutes after opened
    provider: "sendgrid",
    messageId: "msg_stu901",
    templateId: "low_credits_warning_v1",
    metadata: {
      remainingCredits: 15,
      creditType: "geo"
    }
  },
  {
    id: 8,
    type: "audit_completed",
    typeLabel: "Audit Completed",
    recipient: "sarah.smith@example.com",
    recipientName: "Sarah Smith",
    subject: "Your GEO audit is ready!",
    status: "sent",
    sentAt: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    deliveredAt: new Date(Date.now() - 8 * 60 * 60 * 1000 + 2 * 1000),
    openedAt: new Date(Date.now() - 7 * 60 * 60 * 1000), // 7 hours ago
    clickedAt: null,
    provider: "sendgrid",
    messageId: "msg_vwx234",
    templateId: "audit_completed_v1",
    metadata: {
      auditId: 2,
      auditType: "geo",
      localVisibilityScore: 92
    }
  },
  {
    id: 9,
    type: "welcome",
    typeLabel: "Welcome Email",
    recipient: "jennifer.martinez@example.com",
    recipientName: "Jennifer Martinez",
    subject: "Welcome to Serpixa!",
    status: "failed",
    sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    deliveredAt: null,
    openedAt: null,
    clickedAt: null,
    provider: "sendgrid",
    messageId: "msg_yza567",
    templateId: "welcome_email_v1",
    errorMessage: "Invalid email address"
  },
  {
    id: 10,
    type: "renewal",
    typeLabel: "Renewal Reminder",
    recipient: "emily.brown@example.com",
    recipientName: "Emily Brown",
    subject: "Your subscription is renewing soon",
    status: "sent",
    sentAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    deliveredAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 5 * 1000),
    openedAt: null,
    clickedAt: null,
    provider: "sendgrid",
    messageId: "msg_bcd890",
    templateId: "renewal_reminder_v1",
    metadata: {
      subscriptionId: "sub_rst345",
      renewalDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
    }
  },
  {
    id: 11,
    type: "audit_completed",
    typeLabel: "Audit Completed",
    recipient: "john.doe@example.com",
    recipientName: "John Doe",
    subject: "Your SEO audit is ready!",
    status: "sent",
    sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    deliveredAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 1 * 1000),
    openedAt: new Date(Date.now() - 23 * 60 * 60 * 1000), // 23 hours ago
    clickedAt: new Date(Date.now() - 23 * 60 * 60 * 1000 + 3 * 60 * 1000),
    provider: "sendgrid",
    messageId: "msg_efg123",
    templateId: "audit_completed_v1",
    metadata: {
      auditId: 4,
      auditType: "seo",
      auditScore: 91
    }
  },
  {
    id: 12,
    type: "low_credits",
    typeLabel: "Low Credits Warning",
    recipient: "lisa.anderson@example.com",
    recipientName: "Lisa Anderson",
    subject: "Your credits are running low",
    status: "sent",
    sentAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    deliveredAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000 + 2 * 1000),
    openedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
    clickedAt: null,
    provider: "sendgrid",
    messageId: "msg_hij456",
    templateId: "low_credits_warning_v1",
    metadata: {
      remainingCredits: 30,
      creditType: "gbp"
    }
  }
];

// Helper function to get email statistics
export const getEmailStats = (emails) => {
  const total = emails.length;
  const sent = emails.filter(e => e.status === "sent").length;
  const failed = emails.filter(e => e.status === "failed").length;
  const opened = emails.filter(e => e.openedAt !== null).length;
  const clicked = emails.filter(e => e.clickedAt !== null).length;
  
  const byType = {
    welcome: emails.filter(e => e.type === "welcome").length,
    renewal: emails.filter(e => e.type === "renewal").length,
    low_credits: emails.filter(e => e.type === "low_credits").length,
    audit_completed: emails.filter(e => e.type === "audit_completed").length
  };

  const openRate = total > 0 ? ((opened / total) * 100).toFixed(1) : 0;
  const clickRate = total > 0 ? ((clicked / total) * 100).toFixed(1) : 0;

  return {
    total,
    sent,
    failed,
    opened,
    clicked,
    openRate: parseFloat(openRate),
    clickRate: parseFloat(clickRate),
    byType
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

