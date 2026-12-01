import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

import frAudit from "@/messages/fr/audit.json";
import frAuth from "@/messages/fr/auth.json";
import frCommon from "@/messages/fr/common.json";
import frConflict from "@/messages/fr/conflict.json";
import frDashboard from "@/messages/fr/dashboard.json";
import frDocument from "@/messages/fr/document.json";
import frErrors from "@/messages/fr/errors.json";
import frEvent from "@/messages/fr/event.json";
import frInquiry from "@/messages/fr/inquiry.json";
import frMatter from "@/messages/fr/matter.json";
import frParty from "@/messages/fr/party.json";
import frShell from "@/messages/fr/shell.json";
import frTask from "@/messages/fr/task.json";

import enAudit from "@/messages/en/audit.json";
import enAuth from "@/messages/en/auth.json";
import enCommon from "@/messages/en/common.json";
import enConflict from "@/messages/en/conflict.json";
import enDashboard from "@/messages/en/dashboard.json";
import enDocument from "@/messages/en/document.json";
import enErrors from "@/messages/en/errors.json";
import enEvent from "@/messages/en/event.json";
import enInquiry from "@/messages/en/inquiry.json";
import enMatter from "@/messages/en/matter.json";
import enParty from "@/messages/en/party.json";
import enShell from "@/messages/en/shell.json";
import enTask from "@/messages/en/task.json";

const MESSAGES_BY_LOCALE: Record<string, Record<string, any>> = {
  fr: {
    audit: frAudit,
    auth: frAuth,
    common: frCommon,
    conflict: frConflict,
    dashboard: frDashboard,
    document: frDocument,
    errors: frErrors,
    event: frEvent,
    inquiry: frInquiry,
    matter: frMatter,
    party: frParty,
    shell: frShell,
    task: frTask,
  },
  en: {
    audit: enAudit,
    auth: enAuth,
    common: enCommon,
    conflict: enConflict,
    dashboard: enDashboard,
    document: enDocument,
    errors: enErrors,
    event: enEvent,
    inquiry: enInquiry,
    matter: enMatter,
    party: enParty,
    shell: enShell,
    task: enTask,
  },
};

export default getRequestConfig(async ({ locale }) => {
  const targetLocale: string =
    locale && routing.locales.includes(locale as any)
      ? (locale as string)
      : routing.defaultLocale;

  return {
    locale: targetLocale,
    messages: MESSAGES_BY_LOCALE[targetLocale] ?? MESSAGES_BY_LOCALE.fr,
    timeZone: "Africa/Douala",
  };
});
