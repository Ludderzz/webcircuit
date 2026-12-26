// Last updated 26 December 2026. Add a postal address below: UK law expects one.
const ADDRESS = ''; // a service or virtual office address is shown once filled in
const EMAIL = 'webcircuituk@gmail.com';
const WHO = `Webcircuit (webCircuitUK) is a remote business. Email: ${EMAIL}.${ADDRESS ? ` Address for notices: ${ADDRESS}.` : ''} Last updated 26 December 2026.`;

export const policies: Record<string, { title: string; parts: [string, string][] }> = {
  terms: { title: 'Terms and conditions', parts: [
    ['Who we are', WHO],
    ['Demos and quotes', 'Demos are free with no obligation. Work starts once you accept a written quote, which sets out the price, what is included, payment dates and any monthly fee. The quote takes priority over these terms.'],
    ['Your part', 'You send us content and feedback in reasonable time, and confirm you have the right to use any text, images and logos you give us.'],
    ['Hosting, changes and care plan', 'Free hosting covers keeping your website online. Your quote states how many changes are free. A care plan is monthly, and your quote states how to cancel it. A domain name or third-party service may cost extra.'],
    ['Ownership', 'You keep your own content and branding. Your quote states who owns the website design and code, and when.'],
    ['Our portfolio', `We show the websites we build on our own site, with the business name, logo, address and a picture of the site. Tell us at ${EMAIL} if you don’t want yours shown.`],
    ['If something goes wrong', 'We carry out work with reasonable care and skill. We are not responsible for outages or losses caused by third-party services outside our control. Nothing here limits liability that cannot legally be limited, or your statutory rights.'],
    ['Law', 'These terms are governed by the law of England and Wales.'],
  ] },
  refunds: { title: 'Refund and cancellation policy', parts: [
    ['Who we are', WHO],
    ['Cancelling', 'Email us to cancel. You pay for work already carried out, and we refund anything paid beyond that.'],
    ['Consumers', 'If you buy as a consumer rather than a business, you usually have 14 days to cancel. If you ask us to start within that time, you pay for the work done up to when you cancel.'],
    ['Your legal rights', 'This policy does not affect your statutory rights, including where a service is not provided with reasonable care and skill.'],
  ] },
  privacy: { title: 'Privacy policy', parts: [
    ['Who controls your data', WHO],
    ['What we collect', 'Your name, business and contact details, messages, the content you send for your website and records of payments.'],
    ['Why we use it', 'To reply to you and provide our service (contract), to show our work and improve our business (legitimate interests), and to keep required records (legal obligation).'],
    ['Who handles it', 'Providers that run our website, database, email and payments, including Supabase and Vercel. Messages through Facebook are also covered by Meta’s policy. Some providers process data outside the UK under legal safeguards. We do not sell your data.'],
    ['How long we keep it', 'Until you no longer need our support, then we delete it, except records the law requires us to keep, such as tax records. Your website stays in our portfolio unless you tell us otherwise.'],
    ['Cookies', 'We only use a cookie needed for our own staff to log in. We do not use advertising or tracking cookies.'],
    ['Analytics', 'We use Vercel Web Analytics, without cookies, to count visits and see which pages are used.'],
    ['Your rights', 'You can ask to see, correct, delete or restrict your data, or object to how we use it. Email us.'],
    ['Complaints', 'Email us about any data complaint. We will acknowledge it within 30 days and tell you the outcome. You can also complain to the Information Commissioner’s Office at ico.org.uk.'],
  ] },
};
