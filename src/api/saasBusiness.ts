import api from "../utils/Url";

type ApiEnvelope<T> = {
  isSuccess?: boolean;
  message?: string;
  data?: T;
};

export type BillingCheckoutPayload = {
  companyId: string;
  amount: number;
  currency: string;
  planCode: string;
  provider: "razorpay" | "stripe";
  initiatedBy?: string;
};

export type SupportTicketPriority = "low" | "medium" | "high";
export type SupportTicketStatus = "open" | "in_progress" | "resolved" | "closed";

export type SupportTicket = {
  _id: string;
  companyId: string;
  dbName?: string;
  title: string;
  description: string;
  priority: SupportTicketPriority;
  status: SupportTicketStatus;
  resolutionNote?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type UsageMetricRow = {
  _id?: string;
  metricDate: string;
  users: number;
  vehicles: number;
  activeDevices: number;
  apiCalls: number;
};

export async function getCompanyById(companyId: string) {
  const res = await api.get<ApiEnvelope<Record<string, unknown>>>(`/v2/company/${companyId}`);
  return unwrap(res.data);
}

export async function createCheckoutSession(payload: BillingCheckoutPayload) {
  const res = await api.post<ApiEnvelope<Record<string, unknown>>>(
    "/v2/saas/subscriptions/checkout-session",
    payload
  );
  return unwrap(res.data);
}

export async function getUsageSeries(companyId: string, days = 30) {
  const res = await api.get<ApiEnvelope<UsageMetricRow[]>>(
    `/v2/saas/usage/${companyId}?days=${encodeURIComponent(String(days))}`
  );
  return unwrap(res.data) ?? [];
}

export async function createSupportTicket(payload: {
  companyId: string;
  dbName?: string;
  title: string;
  description: string;
  priority?: SupportTicketPriority;
}) {
  const res = await api.post<ApiEnvelope<SupportTicket>>("/v2/saas/support/tickets", payload);
  return unwrap(res.data);
}

export async function listSupportTickets(params: { companyId?: string; status?: string }) {
  const q = new URLSearchParams();
  if (params.companyId) q.set("companyId", params.companyId);
  if (params.status) q.set("status", params.status);
  const res = await api.get<ApiEnvelope<SupportTicket[]>>(`/v2/saas/support/tickets?${q.toString()}`);
  return unwrap(res.data) ?? [];
}

export async function updateSupportTicket(
  ticketId: string,
  patch: Partial<Pick<SupportTicket, "status" | "priority" | "resolutionNote">>
) {
  const res = await api.patch<ApiEnvelope<SupportTicket>>(`/v2/saas/support/tickets/${ticketId}`, patch);
  return unwrap(res.data);
}

export async function startImpersonation(payload: {
  companyId: string;
  targetUsername?: string;
  reason?: string;
}) {
  const res = await api.post<ApiEnvelope<Record<string, unknown>>>(
    "/v2/saas/impersonation/start",
    payload
  );
  return unwrap(res.data);
}

export async function stopImpersonation(sessionId: string) {
  const res = await api.post<ApiEnvelope<Record<string, unknown>>>("/v2/saas/impersonation/stop", {
    sessionId,
  });
  return unwrap(res.data);
}

export async function getRevenueDashboard(days = 30) {
  const res = await api.get<ApiEnvelope<Record<string, unknown>>>(
    `/v2/saas/revenue/dashboard?days=${encodeURIComponent(String(days))}`
  );
  return unwrap(res.data);
}

export function getOwnerCompanyIdFromAccessToken(token?: string): string {
  if (!token) return "";
  try {
    const [, payload] = token.split(".");
    if (!payload) return "";
    const parsed = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    const ownerId = parsed?.ownerId;
    return typeof ownerId === "string" && ownerId !== "SuperAdmin" ? ownerId : "";
  } catch {
    return "";
  }
}

function unwrap<T>(body: ApiEnvelope<T> | undefined): T | undefined {
  if (!body) return undefined;
  if (body.isSuccess === false) {
    throw new Error(body.message || "Request failed");
  }
  return body.data;
}
