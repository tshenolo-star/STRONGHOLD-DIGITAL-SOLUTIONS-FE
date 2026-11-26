import { POST } from "./client";

export type ContactPayload = {
  type?: "contact" | "quote";
  name: FormDataEntryValue | null;
  email: FormDataEntryValue | null;
  phone: FormDataEntryValue | null;
  service?: FormDataEntryValue | null;
  message?: FormDataEntryValue | null;
  company?: FormDataEntryValue | null;
  services?: FormDataEntryValue[];
  businessType?: FormDataEntryValue | null;
  teamSize?: FormDataEntryValue | null;
  timeline?: FormDataEntryValue | null;
  details?: FormDataEntryValue | null;
  website: FormDataEntryValue | null;
};

export const CONTACT_API = {
  SEND: "/api/contact",
};

export const sendContact = (payload: ContactPayload) => POST<{ ok: boolean }>(CONTACT_API.SEND, payload);
