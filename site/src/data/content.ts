export interface Step { title: string; text: string }
export interface Faq { question: string; answer: string }
export interface ToolContent { steps: Step[]; faqs: Faq[]; privacyNote?: string }

export const content: Record<string, ToolContent> = {
  'meta-tags': {
    steps: [
      { title: 'Fill in the page details', text: 'Type the title, description and page URL. Add a share image URL if you have one.' },
      { title: 'Check the length hints', text: 'Keep the title near 60 characters and the description near 160 so search results do not cut them.' },
      { title: 'Copy the tags', text: 'Copy the result and paste it inside the head section of your page.' },
    ],
    faqs: [
      { question: 'What are meta tags?', answer: 'Meta tags are small pieces of HTML in the head of a page. Search engines and social sites read them to build the result or share card.' },
      { question: 'Does this tool upload my text?', answer: 'No. The tags are built in your browser. Nothing is sent to a server.' },
      { question: 'Which tags does it write?', answer: 'Title, description, keywords, author, robots, theme color, canonical link, Open Graph tags and Twitter card tags.' },
    ],
  },
  'og-preview': {
    privacyNote: 'Pasted HTML is parsed in your browser. Images load only when you choose Load image; your browser requests the displayed address without a referrer and may send applicable cookies. Redirects may contact other addresses.',
    steps: [
      { title: 'Paste your head HTML', text: 'Copy the head of your page, or just the meta tags, and paste it into the box.' },
      { title: 'Read the preview', text: 'The card shows the title and description locally. Review the image address and select Load image to request it.' },
      { title: 'Fix the warnings', text: 'Add any missing tags listed under the card, then paste again to check.' },
    ],
    faqs: [
      { question: 'Does it fetch my live page?', answer: 'No. The pasted HTML is parsed in your browser. Images are not fetched automatically; if you choose Load image, your browser requests the displayed address without a referrer. The server can see your IP address and may receive applicable cookies. Redirects may contact other addresses.' },
      { question: 'Which tags are used?', answer: 'It reads og:title, og:description, og:image, og:url, og:site_name and the Twitter card tags. It falls back to the title tag.' },
      { question: 'Why is my image missing?', answer: 'Select Load image after reviewing the destination. The image URL must be absolute HTTP or HTTPS, and the image must be accessible to your browser.' },
    ],
  },
  'robots-txt': {
    steps: [
      { title: 'Set the rules', text: 'List the paths crawlers may visit and the paths they must skip, one per line.' },
      { title: 'Add your sitemap', text: 'Add the full sitemap URL so crawlers find all your pages.' },
      { title: 'Download the file', text: 'Save it as robots.txt and upload it to the root of your site.' },
    ],
    faqs: [
      { question: 'Where does robots.txt go?', answer: 'At the root of your domain, for example https://example.com/robots.txt.' },
      { question: 'Does robots.txt hide pages?', answer: 'No. It asks well-behaved crawlers to stay away. Do not use it to protect private data.' },
      { question: 'Can I block AI crawlers?', answer: 'Yes. Tick the box to add a Disallow rule for common AI crawlers. Only crawlers that obey robots.txt will follow it.' },
    ],
  },
  sitemap: {
    steps: [
      { title: 'Paste your URLs', text: 'Put one full URL on each line. Lines that are not valid URLs are skipped.' },
      { title: 'Choose options', text: 'Optionally set change frequency, priority and last modified date for every URL.' },
      { title: 'Download sitemap.xml', text: 'Save the file, upload it to your site and submit it in Search Console.' },
    ],
    faqs: [
      { question: 'How many URLs can I add?', answer: 'A sitemap file may hold up to 50,000 URLs. This tool stops at that limit.' },
      { question: 'Are duplicates removed?', answer: 'Yes. Repeated URLs are dropped and the tool tells you how many.' },
      { question: 'Is the XML valid?', answer: 'It follows the sitemaps.org 0.9 format, and special characters in URLs are escaped.' },
    ],
  },
  utm: {
    steps: [
      { title: 'Enter the page URL', text: 'Paste the link you want to track.' },
      { title: 'Fill source, medium and campaign', text: 'These three are required. Term, content and id are optional.' },
      { title: 'Copy the tagged link', text: 'Use the new link in your email, post or ad.' },
    ],
    faqs: [
      { question: 'What are UTM parameters?', answer: 'They are tags added to a link so analytics tools can tell where visits come from.' },
      { question: 'Why are values lowercased?', answer: 'Analytics tools treat Email and email as different values. Lowercase with underscores keeps reports clean.' },
      { question: 'Is my existing query string kept?', answer: 'Yes. Existing parameters stay and the UTM parameters are added to them.' },
    ],
  },
  schema: {
    steps: [
      { title: 'Pick a schema type', text: 'Choose Article, FAQ page, Organization, Product, Local business or Breadcrumbs.' },
      { title: 'Fill in the fields', text: 'Empty fields are left out of the result.' },
      { title: 'Copy the script', text: 'Paste the script tag into your page, then test it with Google Rich Results Test.' },
    ],
    faqs: [
      { question: 'What is JSON-LD?', answer: 'It is a way to describe a page to search engines using a script tag with structured data from schema.org.' },
      { question: 'Does it guarantee rich results?', answer: 'No. It writes valid markup. Search engines decide whether to show rich results.' },
      { question: 'Is it safe to paste a closing script tag?', answer: 'The tool escapes the less-than sign in the output so values cannot break out of the script tag.' },
    ],
  },
};
