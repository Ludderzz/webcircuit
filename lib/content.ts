// Edit your wording and prices here.
export const pricesConfirmed = true;

export const plans = [
  { name: 'Starter', price: '£250', for: 'Sole traders and new businesses that need to be found.',
    items: ['One-page website', 'Designed around your logo and colours', 'Works on phones, tablets and computers', 'Basic search engine setup', 'Contact and social links', 'Free hosting'] },
  { name: 'Small business', price: '£800', featured: true, for: 'Established businesses with several services to show.',
    items: ['Up to six pages', 'Everything in Starter', 'Photo gallery or portfolio', 'Enquiry form', 'Local search pages for your area', 'Free support'] },
  { name: 'Custom', price: '£1,000', for: 'Bookings, accounts, dashboards or anything bespoke.',
    items: ['Everything in Business', 'Database and logins', 'Admin area to manage your content', 'Bookings or online payments', 'Scoped and quoted with you first'] },
];

export const services = [
  ['Business websites', 'A clear, quick site that shows what you do, where you work and how to reach you.'],
  ['Web apps', 'Customer portals, job trackers and admin dashboards built around how you already work.'],
  ['Local search', 'Page titles, service pages and structure that help people nearby find you.'],
  ['Redesigns', 'Keep your name and your content, and replace a site that looks dated or loads slowly.'],
];

export const steps = [
  ['Tell us about your business', 'Message us with what you do, who your customers are and any sites you like.'],
  ['See your free demo', 'We put together a preview so you can judge the look before committing.'],
  ['Make it yours', 'Send your changes, photos and wording, and we finish the build.'],
  ['Go live', 'We publish the site, host it and stay on hand for support.'],
];

export const faqs = [
  ['Is the demo really free?', 'Yes. You can look at it and decide, with no obligation to buy.'],
  ['Do I pay for hosting?', 'Hosting is free with your website. A domain name may be a separate cost.'],
  ['Can I ask for changes later?', 'A set number of changes are free. We tell you how many in your quote.'],
  ['What do you need from me?', 'Your logo if you have one, some photos, and a few lines about your services.'],
  ['Do you only work locally?', 'We are based in Clevedon and focus on North Somerset and Bristol. Message us if you are further away.'],
];

// REAL client quotes only, with their permission. Add one line per review.
export const reviews: { quote: string; name: string }[] = [
  { quote: "We are delighted with our Mustard Cafe website and feel it was excellent value for money. Eddie was very responsive and incorporated all of our ideas into the design. The whole site was up and running within 10 days! We would highly recommend this company", name: "Mustard Cafe" },
  { quote: "Worked with what little information I gave for what I wanted for my website. Good customer service throughout, explained things in a non-tech way so I could understand the process and created me a fantastic website with everything I wanted, in the way I wanted it to look. Couldn’t be more pleased!", name: "CB Hairdresser" },
  { quote: "He completely redesigned my website for my local driving school and has done an absolutely fantastic job. The site now looks modern, clear and professional, and is a huge improvement on what I had before.", name: "Jo, Joanne’s Driving School" },
  { quote: "I’m delighted with how easy Eddy made this process, I am not techy so he clearly explained in my language (old) he is knowledgeable and has great ideas.", name: "Alexandra’s Aesthetics" },
  { quote: "Eddie has been supporting us with web design, updates and development. He’s fast to respond and makes useful suggestions and development ideas. Highly recommended", name: "Donate IT" },
];

export const careConfirmed = false; // set true once the list below is what you offer
export const carePrice = ''; // for example '£25'
export const careItems = [
  'Free hosting, kept online and checked',
  'Software and security updates',
  'A set number of content changes each month',
  'Ongoing local search (SEO) work',
  'A short monthly update on your site',
  'Support from the people who built it',
];
