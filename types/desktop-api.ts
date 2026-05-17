/**
 * Response shapes for /api/v1/* — used by the C# desktop client.
 * All responses are wrapped in ApiResponse<T>.
 */

// POST /api/v1/auth
export interface AuthRequest {
  licenseKey: string;
  deviceFingerprint: string;
  deviceName?: string;
  platform?: string;
  appVersion?: string;
}

export interface AuthData {
  token: string;         // JWT, 24h TTL
  expiresIn: number;     // seconds
  plan: string;          // "STARTER" | "PRO" | "LIFETIME"
  deviceId: string;
}

// GET /api/v1/license
export interface LicenseData {
  valid: boolean;
  plan: string;
  status: string;
  expiresAt: string | null;
}

// GET /api/v1/device
export interface DeviceData {
  device: {
    id: string;
    name: string | null;
    platform: string | null;
    appVersion: string | null;
    status: "ACTIVE" | "REVOKED" | "SUSPENDED";
    registeredAt: string;
    lastSeenAt: string | null;
  };
}

// Standard envelope — matches ApiResponse<T> in types/api.ts
export interface Envelope<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
