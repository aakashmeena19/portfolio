function publicProfileUrl(value: string | undefined) {
  if (!value) return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";
export const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "";
export const phoneHref = contactPhone ? `tel:${contactPhone.replace(/[^\d+]/g, "")}` : "";
export const githubUrl = publicProfileUrl(process.env.NEXT_PUBLIC_GITHUB_URL);
export const linkedinUrl = publicProfileUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL);
