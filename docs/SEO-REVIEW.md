# AXST Tattoos — review before production
Base: fc992bcb829e6192bc6a63724ca6135ceb6384de

This change is intended only for the separate seo-optimization branch. No merge or deployment is authorized.

## Included
- Unique Swedish and English routes using the existing page components, URL-driven language, localized navigation (including the booking reference), reciprocal hreflang, canonical URLs, language-specific search and social metadata.
- Homepage copy names Alex Stefani, AXST Tattoos and Unikum Tattoo and accurately describes the specialties and experience supplied by Alex.
- JSON-LD Person, LocalBusiness, Place and WebSite identities.
- Sitemap with eight language-specific pages and gallery image entries generated from the existing public image API; original Swedish routes preserved.
- Google Sheets remains the CMS; contact fallback no longer points at a fictional Stockholm studio.
- Build-time snapshot of original public gallery images, then live API refresh; support both array and wrapped responses. Retain the last valid snapshot if refresh fails. Keep full-size photo URLs for the lightbox and reference booking.
- Same booking endpoint, input controls, CSS and original image files; bilingual style guide using the existing gallery styling. The portrait already in the repository replaces a missing social-preview asset. No third-party photos or fabricated reviews.

## Before approving
1. Check out the full repository on the new branch and install with npm ci. Supply the existing Google Sheets build configuration and run npm run build, then npm run seo:check. Do not copy secret values into the repo.
2. Confirm "Prepared N original portfolio images" is nonzero. If the build cannot access the public gallery API, generate the snapshot in an approved environment or adjust the build integration; never publish an empty gallery snapshot. Review the generated manifest for only public, consented photographs. Rebuild whenever a gallery photo is removed, so removed images do not linger in prerender or the sitemap. The first patch had an empty snapshot; the current branch includes the verified public folder snapshot.
3. Inspect the built HTML for /, /galleri/, /kontakt/, /gdpr/, /en/, /en/gallery/, /en/contact/, /en/privacy/. Confirm body content, image src and descriptions, titles, canonical, hreflang, html lang and valid JSON-LD. Confirm the correct Google Sheets translations on both language routes. Check remaining form status messages and privacy translation against the approved policy.
4. Test language switch from every route, gallery filtering/search/lightbox, reference booking, validation and attachment selection in a preview. Test booking email delivery only when Alex explicitly approves a test enquiry. Verify correct canonical paths against actual production trailing-slash behavior.
5. Confirm Cloudflare production branch is main, preview indexing is disabled and the preview uses the existing API routing. Ensure verified search crawlers can access HTML and images; review firewall logs without weakening security indiscriminately.
6. Confirm gallery count, Lighthouse mobile metrics and no hydration errors. Use a valid snapshot even if API is temporarily unavailable. Validate sitemap, schema and rendering in Google Search Console.
7. Do not merge until Alex approves the preview.

## Next phase: specialty pages & local authority
Build genuinely useful Swedish and English collections only after verifying the actual gallery categories and images (avoid empty or duplicate doorway pages). For each collection use existing photos, descriptive captions, relevant original artist copy, process/context, and an existing booking link.
- Japansk tatuering Göteborg / Japanese tattoo Gothenburg
- Blackwork tatuerare Göteborg / Blackwork tattoo Gothenburg
- Anime tatuering Göteborg / Anime tattoo Gothenburg
- Grafisk tatuering Göteborg / Graphic tattoo Gothenburg
- Fineline tatuering Göteborg / Fine line tattoo Gothenburg
- Texttatuering Göteborg / Lettering tattoo Gothenburg
- Svartgrå tatuering Göteborg / Black and grey tattoo Gothenburg
- Färgtatuering Göteborg / Colour tattoo Gothenburg
- Neo-traditionell tatuering Göteborg / Neo-traditional tattoo Gothenburg
- Dark art tatuering Göteborg / Dark art tattoo Gothenburg

For national search, write useful mentions of Gothenburg, Sweden and travel/consultation details, not fake locations. Ensure the artist and studio's public business information, relevant profiles, links and legitimately earned reviews are correct and consistent. Use verified authorship and actual experience; don't claim an unverified "best tattoo artist" ranking.

## Search access and measurement (not yet configured)

- Existing robots.txt permits crawling. Verify OAI-SearchBot and Googlebot can actually retrieve the pages and images through the hosting firewall. Do not change AI training permissions without approval.
- Maintain a consistent business profile on Google, Bing and the official studio site; ask real clients for honest reviews, not paid or fake ones.
- Submit the verified sitemap and request indexing for the Swedish and English landing pages only after production approval.
Set a pre-release baseline in Google Search Console. Monitor branded/non-branded Swedish/English queries, impressions, clicks, CTR, search position, indexed URLs and image search. Use privacy-appropriate analytics for AI referrals (including chatgpt.com), organic traffic, enquiry clicks and successful booking conversions. Compare 28-day periods after indexing and don't equate traffic with recommendation counts.

Source changes were prepared against the listed base commit. Production API and booking tests require a configured preview, and Google Search Console measurement requires separate access. The patch is not ready to deploy until these verification steps pass.

## Local test results
- Angular production compilation succeeded, including 10 static routes; validated language, canonical, hreflang, one H1 and JSON-LD on the eight intended URLs.
- Route-level lazy loading reduced the initial bundle from 954 kB in the eager SEO build to 686 kB (28% smaller); Angular still reports a 500 kB warning budget. This is a build-size comparison, not a measured real-world speed result.
- Snapshot and image sitemap generation, including prerender and the SEO checker, passed with an isolated synthetic test fixture before the final route-loading refactor. Fixture data was removed from all committed source.
- The actual gallery endpoint returned HTTP 403 from the test environment. At the first review commit the source manifest was intentionally empty; the Cloudinary-connected follow-up below replaces it with verified public assets. The production SEO checker correctly refuses to pass without real image entries. Do not approve a release until it passes.
- No Google Sheets credentials, environment file changes, booking requests, original photos, or deployment configuration are included in this commit.

Owner confirmed Cloudinary is the photo management system. Preserve the existing upload workflow and original image URLs; Google Sheets remains the text/contact CMS. The build snapshot only reads the existing public gallery endpoint and never writes to the Sheet, Cloudinary or booking system. Verify that a normal Cloudinary photo addition/edit/removal propagates through the live gallery and triggers regeneration of the crawlable snapshot.

## Cloudinary-connected follow-up — 21 December 2026
Read 47 assets via the authenticated Cloudinary integration. Only the 46 public active images in the existing tattoos folder are included; the single root-folder asset remains excluded pending owner confirmation. The branch now contains an exact snapshot of these 46 public original URLs and 46 localized title/ALT/related search-term records based on the artist's existing captions and descriptions (not independent visual inspection). No original pixels, URLs, tags, context, folders or account settings were changed in Cloudinary. Existing website tag filters are unchanged; bilingual related terms are used by gallery search instead. Metadata overrides apply only when the exact original URL matches, so a replacement photo or a new upload will not inherit old descriptions. The live API remains the primary browser refresh source and a successful empty response clears the gallery rather than retaining old items.

The actual-gallery production compilation and SEO checker now pass using the connected library snapshot. Additional checks verified all 46 unique localized descriptions in each prerendered gallery and all 92 image sitemap entries (46 per language). The previous HTTP 403 prevented fetching the public endpoint from this environment; the connector snapshot resolves the empty HTML blocker for this review build, not the underlying API access or automatic refresh issue. Before release, test the normal hosting build, Cloudinary add/remove propagation and privacy/consent. Rebuild on asset removal, because static snapshots persist until rebuilt. No main merge or production deployment authorized.
