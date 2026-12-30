/**
 * Shape a stored website lead for the admin app. `metadata` holds the form's own fields.
 * @param {{websiteLeadId:number,name:string,phone:string,email:string,locality:string,source:string,message:string,metadata:Record<string,unknown>|null,fileCount:number}} lead
 */
export function toAdminLead({ websiteLeadId, name, phone, email, locality, source, message, metadata, fileCount }) {
  const answers = Object.entries(metadata ?? {})
    .filter(([key, value]) => key !== 'message' && ['string', 'number'].includes(typeof value) && value !== '')
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
  const notes = [
    `Website form: ${source}`,
    fileCount ? `${fileCount} file(s) attached, see the website email` : '',
  ].filter(Boolean).join('\n');
  return { websiteLeadId, name, phone, email, locality, problem: message || answers, notes };
}

/** The website already holds the lead and emails it, so failure here is logged, never shown to the visitor. */
export async function forwardToAdmin(binding, lead) {
  if (!binding) return false;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      await binding.createLead(lead);
      return true;
    } catch (error) {
      console.error('Admin lead sync failed', { websiteLeadId: lead.websiteLeadId, attempt, error: String(error) });
    }
  }
  return false;
}
