# SEO and AEO: what to do from your side

Your to-do list for getting vidyakashi.in found on Google and Bing, and quoted by answer engines: Google AI Overviews, ChatGPT, Perplexity, Gemini and Copilot. The code is already set up. These steps need your accounts, your decisions or your time.

## This week (about 1 hour)

### 1. Google Search Console (most important)
1. Go to https://search.google.com/search-console and add a **Domain** property for `vidyakashi.in`.
2. Verify it with the DNS TXT record Google gives you. Add the record at your domain registrar. With this method you don't need to change any code.
   - If you choose the "HTML tag" method instead, copy only the `content="..."` value and add it in your hosting settings as the environment variable `GOOGLE_SITE_VERIFICATION`. Then redeploy.
3. Go to **Sitemaps** and submit `https://www.vidyakashi.in/sitemap.xml`.
4. Go to **URL inspection**, check `https://www.vidyakashi.in/` and `https://www.vidyakashi.in/alvas-school-faq`, and click **Request indexing** for each.

### 2. Bing Webmaster Tools (ChatGPT search and Copilot use Bing's index)
1. Go to https://www.bing.com/webmasters and choose **Import from Google Search Console**. This is one click once step 1 is done.
2. If you don't import, verify with the meta tag method and set its value as `BING_SITE_VERIFICATION`, then redeploy.
3. Submit the same sitemap.

### 3. Check that the structured data is valid
- Test both pages at https://search.google.com/test/rich-results and https://validator.schema.org.
- Test how a shared link looks: paste the URL into a WhatsApp chat, or into https://www.opengraph.xyz.

## Decisions I need from you

1. **Who runs Vidyakashi?** Google and the AI engines trust a site more when they can see who is behind it. Send me a name or organisation, a short bio, and a real email or phone number. I'll add an About page, author details in the structured data, and switch on the contact section. The contact details in `src/data/site.ts` are placeholders right now.
2. **Social profiles.** Send me the links to any Instagram, YouTube, Facebook or X accounts for Vidyakashi. I'll add them to the structured data (`sameAs`), which helps search engines connect your brand across sites.
3. **vidyakashi.com ("Vidyakashi Career Academy")**: if this site is yours too, add a link from it to vidyakashi.in. A link from a related site of your own is the easiest good backlink you can get.
4. **The opening splash screen** hides the page for about 1 second on the first visit. That delays Google's speed score (LCP). Removing it, or shortening it to about 0.3 s, would help. Tell me which you prefer.

## Every week (15 to 30 minutes)

- **Send me new Alva's news** (results, sports, events), or ask me to search for it. Regular, dated, sourced updates are the strongest signal for "latest news" queries and for AI answers.
- **Check Search Console's Performance report**: which questions people search, and which pages show up. Questions that get impressions but few clicks are the next FAQ answers to write.

## Every month

- **Ask the AI engines the questions parents ask**, for example "Alva's School Moodbidri fees", "Does Alva's have a hostel?" and "Alva's SSLC result 2026". Ask in ChatGPT, Perplexity, Gemini and Google. Note whether vidyakashi.in is cited, and send me the questions where it isn't.
- **Build mentions and backlinks.** Answer engines lean heavily on how often other sites mention you.
  - Answer parents' questions about Alva's on Quora and Reddit (r/mangalore, r/karnataka), and link to the matching FAQ answer.
  - Post short videos or reels that point to the guide (for example "Alva's School results in 60 seconds").
  - Get listed on school directories and local Dakshina Kannada education pages.
  - Contact local news sites and alumni groups. A source-backed parent's guide is something they are happy to link to.
  - Don't buy links or use link farms. Google penalises them.

## Content to add next (tell me when, and I'll build it)

| When | Page or update | Searches it targets |
|---|---|---|
| Jan 2027 | Nudisiri-Virasat 2027 recap (after 10 Jan) | "Alva's Nudisiri 2027", "Alva's Virasat" |
| Jan to Mar 2027 | Admissions 2027-28 page: dates, process, sports quota camp | "Alva's admission 2027", "Alva's sports quota" |
| Apr to May 2027 | SSLC 2027 and II PUC 2027 results for Alva's | "Alva's SSLC result 2027" |
| Any time | Fees and hostel page (only with verified figures) | "Alva's school fees", "Alva's hostel" |
| Any time | Kannada version of the guide | Kannada searches, which have far less competition |

## Already done in the code (23 Dec 2026)

- Page titles: child pages now end in "| Vidyakashi". Robots tags allow full snippets and large image previews.
- Branded share image for WhatsApp, Facebook and X, with Twitter/X card tags.
- Removed the duplicate FAQ structured data from the homepage. Google asks for it on one page only, and the full FAQ page keeps it.
- The homepage FAQ section now links to the full FAQ page.
- Replaced a source link whose domain (mangaloretoday.com) now serves a spam site with the archived copy.
- Richer Organization, WebSite and WebPage structured data.
- Spots for Search Console verification tokens (`GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`).
- Already in place before: canonical URLs, sitemap, robots.txt, FAQPage, Event and School structured data, `/llms.txt` for AI tools, and dated sources on every claim.
