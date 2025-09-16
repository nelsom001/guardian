export const COMPANYNAME = `Guardian Global Asset Recovery`;
export const HQ = `New York, NY 10004, USA`;
export const HQ2 = `Frankfurt am Main, Germany`;
export const EMAIL =
  process.env.NODE_ENV == "production"
    ? `contactguardianassetrecovery@gmail.com`
    : "helpin0hand@gmail.com";
export const TEL = `(863) 216-3835`;
export const WHATSAPPLINK = `https://wa.me/8632163835`;

export interface MassEmailProp {
  email: string;
  name: string;
}
export interface MailProp {
  data: {
    to: MassEmailProp;
    subject: string;
    htmlbody: string;
  }[];
}
