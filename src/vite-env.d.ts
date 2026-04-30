/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE?: string;
  readonly VITE_GLOBAL_API_V1?: string;
  readonly VITE_BOT_API_BASE?: string;
  readonly VITE_NODE_API_BASE?: string;
  readonly VITE_TENANT_DEFAULT_NAME?: string;
  readonly VITE_TENANT_DEFAULT_LOGO?: string;
  /** Apex host for tenant subdomains; defaults to {@link VITE_ROOT_DOMAIN}. */
  readonly VITE_TENANT_BASE_HOST?: string;
  readonly VITE_ROOT_DOMAIN?: string;
  /** Dev: send fixed `x-tenant-id` when host has no subdomain (e.g. localhost). */
  readonly VITE_X_TENANT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "react-google-recaptcha" {
  import type { Component, CSSProperties } from "react";

  export interface ReCAPTCHAProps {
    sitekey: string;
    onChange?: (token: string | null) => void;
    onExpired?: () => void;
    onErrored?: () => void;
    theme?: "light" | "dark";
    type?: "image" | "audio";
    size?: "compact" | "normal" | "invisible" | "flexible" | string;
    tabindex?: number;
    hl?: string;
    badge?: "bottomright" | "bottomleft" | "inline";
    style?: CSSProperties;
    className?: string;
  }

  export default class ReCAPTCHA extends Component<ReCAPTCHAProps> {
    getValue(): string | null;
    reset(): void;
    execute(): void;
    executeAsync(): Promise<string | null>;
  }
}
