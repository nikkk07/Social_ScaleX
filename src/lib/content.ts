// ─────────────────────────────────────────────────────────────────────
// Marketing content, typed and in one place.
//
// Every page, every JSON-LD node and /llms.txt render from this file, so
// structured data can never say something the visible page does not.
//
// Rules:
//   · Never invent a metric, a price, a client, a review or a guarantee.
//   · Facts about Instagram, Meta, Google or Indian rules cite the official
//     source in src/lib/sources.ts. If it can't be cited, it isn't written.
//   · Client figures are point-in-time snapshots from each client's own
//     dashboard, published with permission (see PORTFOLIO).
// ─────────────────────────────────────────────────────────────────────

export interface Faq {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  desc: string;
}

export interface Service {
  slug: string;
  /** Short name for menus, cards and breadcrumbs. */
  name: string;
  /** <title> without the brand (the layout template appends it). */
  metaTitle: string;
  metaDescription: string;
  /** The page's one H1, written the way people search for it. */
  h1: string;
  /** 40–60 word answer directly under the H1. Stands alone when quoted. */
  lede: string;
  /** What changes for the client. Used on cards. */
  outcome: string;
  deliverables: string[];
  fit: string[];
  notFit: string[];
  steps: Step[];
  faqs: Faq[];
  /** PORTFOLIO ids whose work used this service. Empty = no case to show. */
  caseIds: string[];
  related: string[];
  /** Owner-approved starting price, e.g. '₹15,000 a month'. Absent = "quoted on a free call". */
  priceFrom?: string;
  /**
   * Question-style section headings, each with a 40–60 word answer shown
   * directly under it. Absent = the template's default headings.
   */
  qa?: Partial<Record<'included' | 'fit' | 'how' | 'proof', { q: string; a: string }>> & { faq?: string };
  /** ISO date of this page's last real content change. Absent = SERVICES_UPDATED. */
  updated?: string;
}

/** Last content change shared by every service page (shown on the page and used in the sitemap). */
export const SERVICES_UPDATED = '2026-11-05';
export const serviceUpdated = (s: Pick<Service, 'updated'>): string => s.updated ?? SERVICES_UPDATED;

/**
 * Client quotes. Add one only with the client's written permission, in their
 * exact words, with the date it was given. Empty = the section is not shown.
 */
export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. 'Owner, Saini Telecom'. */
  role: string;
  /** PORTFOLIO id, when the quote is from a client on the results page. */
  clientId?: string;
  /** Service slugs the quote is about, so it shows on those pages. */
  services: string[];
  /** YYYY-MM-DD the quote was given. */
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [];

export const SERVICES: Service[] = [
  {
    slug: 'instagram-marketing',
    name: 'Instagram & Facebook management',
    metaTitle: 'Instagram Marketing Agency in Delhi NCR',
    metaDescription:
      'Instagram account management services in Delhi NCR: content calendar, Reels, captions, comment and DM replies, profile fixes. Book a free strategy call.',
    h1: 'Instagram marketing agency in Delhi NCR',
    lede:
      'We’re an Instagram marketing company in Delhi NCR that runs your account day to day. We plan the feed, shoot and post Reels and Stories, write captions, reply to comments and DMs, and fix the profile so new visitors follow. Your Facebook Page runs from the same plan, and you approve the direction each month.',
    qa: {
      included: {
        q: 'What do Instagram account management services include?',
        a: 'Everything it takes to run the page each month: a content calendar, Reels, carousels and Stories, captions, comment and DM replies, and a profile that turns visitors into followers. Your Facebook Page posts from the same calendar, and you get one report a month from your own Instagram Insights.',
      },
      fit: {
        q: 'Who should hire an Instagram marketing agency?',
        a: 'Hire one if your customers already spend time on Instagram and nobody on your team has the hours to shoot, post and reply every day. Skip it if you want a guaranteed follower number or a single post for an occasion.',
      },
      how: {
        q: 'How does Instagram account handling work?',
        a: 'It runs in a monthly loop. We audit your page against three competitors, plan a calendar you approve, then shoot, post and reply every day. At the end of the month we review what reached new people and change the next plan. Nothing goes live without your approval.',
      },
      proof: {
        q: 'Which Instagram accounts have we grown?',
        a: 'Three stores, all on Instagram. Saini Telecom grew from 400 to 20K followers between 21 May 2026 and 2 January 2027. Big Discount Mart grew from 800 to 10.8K followers between 4 May and 14 July 2026. PraGo Outdoors grew from about 4.4K followers on 10 October 2025 to 45.5K on 2 January 2027.',
      },
      faq: 'Questions about Instagram marketing services in Delhi',
    },
    outcome:
      'Your page runs without you. Posts go out on schedule, comments get answered, and you approve the direction once a month.',
    deliverables: [
      'Monthly content calendar built on clear content pillars',
      'Reels, carousels and Stories produced and scheduled',
      'Captions and hashtags written for every post',
      'Comment and DM replies handled for you',
      'Bio, highlights and link-in-bio rebuilt so first-time visitors follow',
      'Facebook Page posting from the same calendar',
      'Collab posts and creator partnerships',
      'Monthly report pulled from your own Instagram Insights',
    ],
    fit: [
      'Brands and shops whose customers already spend time on Instagram',
      'Creators who want to post consistently without doing all of it themselves',
      'Businesses with a quiet page that needs restarting properly',
    ],
    notFit: [
      'You want a guaranteed follower number. Nobody honest can promise one.',
      'You need a single post for an occasion, not a page run month after month.',
    ],
    steps: [
      { title: 'Audit', desc: 'We go through your page, your Insights and three competitors in your category, and write down what to keep, fix and stop.' },
      { title: 'Plan', desc: 'A monthly calendar with content pillars, formats and posting days. Nothing goes live until you approve it.' },
      { title: 'Run', desc: 'We shoot, edit, post, write captions and reply to comments and DMs, so the page stays active every day.' },
      { title: 'Review', desc: 'A monthly report from your own Insights: what reached new people, what they watched, and what changes next month.' },
    ],
    faqs: [
      {
        q: 'Is there an Instagram marketing agency near me?',
        a: 'If you are in Delhi, Noida, Gurugram, Ghaziabad or Faridabad, yes: we are based in Delhi NCR and shoot on location across all five, and you can check your area or pin code on our areas page. Page management, ads and reporting run remotely, so we also work with brands anywhere in India.',
      },
      {
        q: 'Will you need my Instagram password?',
        a: 'No. You add us as a partner in your Meta business portfolio, so the account stays yours and you can remove our access at any time. [Meta Business Help](https://www.facebook.com/business/help/1717412048538897) Instagram warns against apps that ask for your login, and its terms forbid collecting other people’s login details. We don’t ask for yours. [Instagram Help](https://help.instagram.com/263751177667145)',
      },
      {
        q: 'Do you buy followers or use engagement apps?',
        a: 'Never. Instagram says it may remove likes and follows that come from these apps and can limit the accounts using them. [Instagram Help](https://help.instagram.com/263751177667145) Buying likes can also make an account ineligible for recommendations. [Recommendations guidelines](https://help.instagram.com/313829416281232/) We never buy followers, likes or comments for the accounts we manage.',
      },
      {
        q: 'How many posts a month will you publish?',
        a: 'We set the number in the plan we agree after the audit, and it goes into the calendar you approve. We’d rather post fewer Reels that people watch to the end than hit a number for its own sake. Instagram says one of its most important predictions for Reels is whether you’ll watch one all the way through. [Instagram ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained)',
      },
      {
        q: 'How much do Instagram marketing services cost in Delhi?',
        a: 'It depends on four things: how many Reels and posts go out each month, how many shoot days that needs, whether we also handle comment and DM replies, and whether you run ads. Ad spend goes to Meta from your own ad account, separate from our fee. You get a written monthly quote after the free call, before any work starts.',
      },
      {
        q: 'Do you manage Facebook as well?',
        a: 'Yes. Your Facebook Page is posted from the same monthly calendar, with formats adjusted for Facebook. If you also run ads, both accounts sit in one Meta business portfolio that you own.',
      },
    ],
    caseIds: ['prago', 'saini-telecom', 'big-discount-mart'],
    related: ['reels-production', 'meta-ads', 'social-media-strategy'],
  },
  {
    slug: 'reels-production',
    name: 'Reels & video production',
    metaTitle: 'Reels & Short Video Production in Delhi NCR',
    metaDescription:
      'Instagram Reels and YouTube Shorts shot, edited and captioned in-house in Delhi NCR. Hooks written for watch time and shares. Book a free strategy call.',
    h1: 'Reels and short video production in Delhi NCR',
    lede:
      'We produce the videos ourselves. Shooting, editing, motion graphics, sound and captions all happen in-house, so you are not hunting for freelancers or filming on your phone between meetings. Give us product access or a shoot date, and finished Reels, YouTube Shorts and carousels come back ready to publish.',
    qa: {
      included: {
        q: 'What does Reels production include?',
        a: 'Every step from idea to upload: hooks and a script before the shoot, filming on location in Delhi NCR, editing, captions, sound and motion graphics. You get finished Reels, YouTube Shorts and carousels with no other app’s watermark, and the raw footage if you ask for it.',
      },
      fit: {
        q: 'Who needs a Reels production agency?',
        a: 'Brands with no in-house video team, creators who shoot plenty but can’t find time to edit, and products that sell better when people see them in use. If you only need template graphics, or a TV commercial with a full studio crew, you need a different kind of team.',
      },
      how: {
        q: 'How does a Reels shoot work with us?',
        a: 'We agree the message and write the hooks first, so the shoot day has no guesswork. Then we film at your store, your venue or outdoors, edit, and show you the cut before it posts. Once it’s live, we check watch time and shares and feed that into the next shoot.',
      },
      proof: {
        q: 'Whose Reels have we made?',
        a: 'PraGo Outdoors, AC Delhi Vlogs and Subh Journey. PraGo grew from about 4.4K Instagram followers when we started on 10 October 2025 to 45.5K on 2 January 2027, and passed 6M views in 30 days on 19 November 2026. Between July 2026 and January 2027, AC Delhi Vlogs grew from 336K to 351K Instagram followers and Subh Journey from 15.9K to 26.5K.',
      },
      faq: 'Questions about Reels and short video production',
    },
    outcome:
      'You stop filming on your phone between meetings. Finished Reels and posts arrive ready to publish.',
    deliverables: [
      'Reels and YouTube Shorts, shot and edited end to end',
      'Hooks and scripts planned before the shoot',
      'Static posts and carousels designed to your brand',
      'Talking-head and explainer video editing',
      'Motion graphics, on-screen captions and sound design',
      'Clean exports with no other app’s watermark',
      'Raw footage and project files handed over on request',
    ],
    fit: [
      'Brands without an in-house video team',
      'Creators who shoot plenty but have no time to edit',
      'Products that sell better when people see them being used',
    ],
    notFit: [
      'You only need template graphics, not filmed content.',
      'You are looking for a television commercial with a full studio crew.',
    ],
    steps: [
      { title: 'Brief', desc: 'We agree the message, write the hooks and plan a shot list, so the shoot day has no guesswork.' },
      { title: 'Shoot', desc: 'On location across Delhi NCR, at your store, your venue or outdoors.' },
      { title: 'Edit', desc: 'Cuts, captions, sound and graphics. You see the edit before it posts.' },
      { title: 'Learn', desc: 'We check watch time and shares on every Reel and feed what worked into the next shoot.' },
    ],
    faqs: [
      {
        q: 'Can we hire a content creator for our brand?',
        a: 'Yes. Our in-house team works as your content creator: we plan, shoot, edit and caption Reels, Shorts and posts for your brand. If you want creators with their own following to post about you, that is influencer marketing.',
      },
      {
        q: 'What makes a Reel reach more people?',
        a: 'Instagram says its most important Reels predictions are how likely someone is to share it, watch it to the end, like it and open its audio page. [Instagram ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained) Adam Mosseri has named watch time, likes per reach and sends per reach as the top signals. [Social Media Today](https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/) So we edit for the first seconds and for rewatches, not for the thumbnail.',
      },
      {
        q: 'Can the same videos go on YouTube Shorts?',
        a: 'Yes. We cut the same shoot for Reels and Shorts and export clean files. Instagram says it shows watermarked Reels, and Reels already posted on Instagram, to fewer people, so we never re-upload another app’s export. [Instagram ranking explained](https://about.instagram.com/blog/announcements/instagram-ranking-explained)',
      },
      {
        q: 'Who owns the footage?',
        a: 'You do. Every finished video belongs to your brand, and the raw footage and project files are handed over on request, including if you stop working with us.',
      },
      {
        q: 'Do you only shoot in Delhi NCR?',
        a: 'Most of our shoots happen across Delhi, Noida and Gurugram. If you are elsewhere in India, ask on the call. Editing footage you send us works from anywhere.',
      },
      {
        q: 'How much does Reels production cost?',
        a: 'It depends on how many videos you need each month, how many shoot days that takes, and how much editing each one needs, such as motion graphics or talking-head cuts. You get a written monthly quote after the free call, before any shoot is booked.',
      },
    ],
    caseIds: ['prago', 'acdelhivlogs', 'subh'],
    related: ['instagram-marketing', 'product-shoots', 'youtube-management'],
  },
  {
    slug: 'meta-ads',
    name: 'Meta ads (Facebook & Instagram)',
    metaTitle: 'Meta Ads Agency in Delhi NCR',
    metaDescription:
      'Facebook and Instagram ads for Delhi NCR businesses: lead forms, click-to-WhatsApp, Pixel and Conversions API, weekly creative testing. Free strategy call.',
    h1: 'Meta ads agency in Delhi NCR for Facebook and Instagram ads',
    lede:
      'We build the campaign structure, make the ad creative, set the audience, then test versions against each other until the cost per result stops falling. The ad account stays in your own Meta business portfolio under your billing, so you see every campaign, every rupee spent and every lead directly.',
    qa: {
      included: {
        q: 'What does a Meta ads agency do for you?',
        a: 'We plan and run your Facebook and Instagram ads end to end: campaign structure, audiences, ad creative made for paid placements, lead forms or click-to-WhatsApp, and Pixel plus Conversions API tracking. Every week we pause losing ads, make new versions of the winners and report spend and cost per result.',
      },
      fit: {
        q: 'Which businesses should run Meta ads?',
        a: 'Local businesses that want calls, enquiries or WhatsApp chats, online stores whose buyers already scroll Instagram, and launches that need reach in one city. If you need ads live today before tracking works, or your budget can’t run long enough for Meta to learn, we’ll tell you on the call.',
      },
      how: {
        q: 'How do we run Facebook and Instagram ads?',
        a: 'We check your Pixel, Conversions API and past campaigns before any money is spent. Then we write down the offer, the audience and the result we’re paying for, launch, and leave campaigns alone through the learning phase. After that, every week, losing ads stop and winning angles get new versions.',
      },
      faq: 'Questions about Meta ads in Delhi NCR',
    },
    outcome:
      'Your ad spend stops guessing. We test creative against creative until the cost per result stops falling.',
    deliverables: [
      'Campaign, ad set and audience structure',
      'Ad creative made for paid placements, not boosted posts',
      'Lead ads with instant forms, or click-to-WhatsApp ads',
      'Meta Pixel and Conversions API set up and checked',
      'A/B tests on creative and audiences',
      'Retargeting and lookalike audiences',
      'Weekly report on spend and cost per result',
    ],
    fit: [
      'Local businesses that want enquiries, calls or WhatsApp chats',
      'Online stores selling to people who already scroll Instagram',
      'Launches and events that need to reach people in one city',
    ],
    notFit: [
      'You want ads live today, before tracking works. We fix measurement first.',
      'The budget can’t run long enough for Meta to learn. We will tell you on the call.',
    ],
    steps: [
      { title: 'Check', desc: 'Pixel, Conversions API, business portfolio and past campaigns reviewed before any money is spent.' },
      { title: 'Plan', desc: 'Offer, audience and creative angles written down, with the result we are paying for defined up front.' },
      { title: 'Launch', desc: 'Campaigns go live and are left alone through the learning phase instead of being edited every day.' },
      { title: 'Improve', desc: 'Weekly: losing ads paused, winning angles given new versions, spend and cost per result reported.' },
    ],
    faqs: [
      {
        q: 'How much should we spend on Meta ads?',
        a: 'Meta publishes no fixed minimum in rupees. Its own guidance is that a daily budget should be at least five times your cost-per-result goal, and that an ad set usually leaves the learning phase after about 50 results in a week. [About ad budgets](https://www.facebook.com/business/help/203183363050448) [Learning phase](https://www.facebook.com/business/help/112167992830700) We size the budget from those two numbers, and you pay Meta directly.',
      },
      {
        q: 'Lead forms or WhatsApp: which works better?',
        a: 'Lead ads collect details inside Facebook or Instagram without sending people to a website. Click-to-WhatsApp ads open a chat with your business instead. [Lead ads](https://www.facebook.com/business/help/761812391313386) [Click to WhatsApp](https://www.facebook.com/business/help/447934475640650) We usually test both. Forms tend to give more volume and WhatsApp gives live conversations, so the winner depends on how quickly your team replies.',
      },
      {
        q: 'Why set up the Conversions API as well as the Pixel?',
        a: 'Meta says the Conversions API is less affected by browser loading errors, connectivity issues and ad blockers than the Pixel alone, and that using both helps lower cost per result. [Conversions API](https://www.facebook.com/business/help/AboutConversionsAPI) Without reliable tracking, the system optimises for cheap clicks instead of customers.',
      },
      {
        q: 'Who owns the ad account?',
        a: 'You do. We work through partner access in your Meta business portfolio. Under Meta’s rules, a partner can’t share your assets with another business; only the owner can. [Meta Business Help](https://www.facebook.com/business/help/1717412048538897) Remove our access and everything stays with you.',
      },
      {
        q: 'How much does a Meta ads agency charge?',
        a: 'Our fee and your ad spend are separate, and you pay Meta directly from your own ad account. The fee depends on how many campaigns run at once, how much new ad creative you need each month, and whether tracking needs setting up first. You get a written quote after the free call.',
      },
    ],
    caseIds: [],
    related: ['google-ads', 'reels-production', 'instagram-marketing'],
  },
  {
    slug: 'google-ads',
    name: 'Google Ads',
    metaTitle: 'Google Ads Management in Delhi NCR',
    metaDescription:
      'Google Ads for Delhi NCR businesses: search campaigns on the keywords buyers use, conversion tracking, weekly search-term cleanup, account in your name.',
    h1: 'Google Ads management for Delhi NCR businesses',
    lede:
      'Google Ads puts your business in front of people who are already searching for what you sell. We build Search campaigns around the words your buyers type, add Performance Max where it fits, connect conversion tracking and your Google Business Profile, and report cost per lead from an account you own.',
    qa: {
      included: {
        q: 'What does Google Ads management include?',
        a: 'Keyword research and a Search campaign built on the words your buyers type, ad copy with call, sitelink and location assets, Performance Max where it fits, and conversion tracking with enhanced conversions. Every week we read the search terms, cut wasted spend and report cost per lead.',
      },
      fit: {
        q: 'Who should use Google Ads?',
        a: 'Businesses people already search for, such as services, clinics, institutes and local stores, and brands that run Meta ads and want leads with clearer intent. If nobody searches for your product yet, Google Ads has little to catch. Meta ads usually create that demand first.',
      },
      how: {
        q: 'How do we manage a Google Ads account?',
        a: 'We first check what people in your area actually search for, and whether those searches are worth paying for. Then we set up the account in your name with conversion tracking, launch on a tight keyword list, and clean up the search terms every week.',
      },
      faq: 'Questions about Google Ads in Delhi NCR',
    },
    outcome:
      'You reach people at the moment they search, and you can see which searches turned into customers.',
    deliverables: [
      'Keyword research and Search campaign build',
      'Ad copy with sitelink, call and location assets',
      'Performance Max for lead or store goals, where it fits',
      'Conversion tracking with enhanced conversions',
      'Weekly search-term review and negative keywords',
      'Monthly report on cost per lead and wasted spend',
    ],
    fit: [
      'Businesses people already search for: services, clinics, institutes, local stores',
      'Brands running Meta ads that want leads with clearer intent',
      'Anyone paying for clicks without knowing which ones became customers',
    ],
    notFit: [
      'Nobody searches for your product yet. Meta ads usually create that demand first.',
    ],
    steps: [
      { title: 'Demand check', desc: 'We look at what people in your area actually search for, and whether the searches are worth paying for.' },
      { title: 'Setup', desc: 'Account in your name, conversion tracking, Google Business Profile link and campaign structure.' },
      { title: 'Launch', desc: 'Search campaigns go live on a tight keyword list, with call and location assets for local intent.' },
      { title: 'Cleanup', desc: 'Every week we read the search terms, cut the ones that waste money and move budget to the ones that convert.' },
    ],
    faqs: [
      {
        q: 'Should a local business start with Google Ads or Meta ads?',
        a: 'If people already search for what you sell, Google Search ads catch them at the moment of intent. If they don’t search for it yet, Meta ads find them by interest and behaviour. Many local businesses end up using both. We start with whichever has the clearer path to a paying customer.',
      },
      {
        q: 'How does Google decide what I pay per click?',
        a: 'Google runs an auction for every search. Where your ad shows depends on your bid, the quality of your ad and landing page, and the searcher’s context. Google says higher-quality ads can often lead to lower costs per click, and what you actually pay is often less than your maximum bid. [Ad Rank](https://support.google.com/google-ads/answer/1722122) [The ad auction](https://support.google.com/google-ads/answer/6366577)',
      },
      {
        q: 'Will I own the Google Ads account?',
        a: 'Yes. Google’s guidance for advertisers says an agency must set up a separate Ads account for you and that you have the right to know the clicks, impressions and total cost. [Google advertiser guide](https://support.google.com/adspolicy/answer/9457109) We are added as users on your account, and you keep admin access.',
      },
      {
        q: 'Can people still call us straight from an ad?',
        a: 'Yes, through call assets. Google removed the option to create new call-only ads in February 2026, so we add your phone number as a call asset on your Search ads and people can tap to call from the results page. [About call ads](https://support.google.com/google-ads/answer/6341403)',
      },
      {
        q: 'How much does Google Ads management cost?',
        a: 'Our fee and your ad spend are separate, and you pay Google directly from an account in your name. The fee depends on how many campaigns and locations we run and how much conversion tracking needs setting up. You get a written quote after the free call.',
      },
    ],
    caseIds: [],
    related: ['meta-ads', 'social-media-strategy', 'instagram-marketing'],
  },
  {
    slug: 'youtube-management',
    name: 'YouTube channel management',
    metaTitle: 'YouTube Channel Management Services',
    metaDescription:
      'YouTube channel management for brands and creators: titles, thumbnails, Shorts, playlists and Studio reviews. One channel we run has passed 100K subscribers.',
    h1: 'YouTube channel management for brands and creators',
    lede:
      'We run the channel around your videos: titles, descriptions and thumbnails, Shorts cut from long-form, playlists and channel layout, the upload schedule, and a monthly review of watch time and subscribers from YouTube Studio. One channel we work on today has 101K subscribers.',
    qa: {
      included: {
        q: 'What does YouTube channel management include?',
        a: 'Everything around your videos: the upload schedule, titles, descriptions and thumbnails, Shorts cut from long-form, the channel banner, sections and playlists, comment replies and community posts. Each month we review views, watch time, average view duration and subscribers in YouTube Studio.',
      },
      fit: {
        q: 'Who needs a YouTube channel manager?',
        a: 'Creators with plenty of footage and no time to package it, brands with product or explainer videos that nobody finds, and Instagram creators who want the same shoots working on a second platform. If you expect ad earnings within a month, YouTube isn’t that fast.',
      },
      how: {
        q: 'How do we manage a YouTube channel?',
        a: 'We start with an audit: which videos brought subscribers, where viewers drop off and how the channel looks to a first-time visitor. Then we set up a title and thumbnail system, publish long-form videos plus Shorts cut from them, and review the numbers in YouTube Studio every month.',
      },
      proof: {
        q: 'Which YouTube channels do we manage?',
        a: 'AC Delhi Vlogs and Journey Without Visa. Between July and September 2026, AC Delhi Vlogs grew from 96.6K to 101K subscribers and Journey Without Visa from 22.1K to 26K. Journey Without Visa’s YouTube Studio report showed 514 new subscribers in 28 days.',
      },
      faq: 'Questions about YouTube channel management',
    },
    outcome:
      'Your videos go out packaged properly, on schedule, and you know which ones are bringing subscribers.',
    deliverables: [
      'Upload schedule and video planning',
      'Titles, descriptions and thumbnail design',
      'Shorts cut from long-form videos',
      'Channel banner, sections and playlist layout',
      'Comment replies and community posts',
      'Monthly watch time and subscriber review from YouTube Studio',
    ],
    fit: [
      'Creators with plenty of footage and no time to package it',
      'Brands with product or explainer videos that nobody finds',
      'Instagram creators who want the same shoots working on a second platform',
    ],
    notFit: [
      'You expect a channel to earn from ads within a month. YouTube grows slowly, then compounds.',
    ],
    steps: [
      { title: 'Audit', desc: 'Which videos brought subscribers, where viewers drop off, and how the channel looks to a first-time visitor.' },
      { title: 'Package', desc: 'Title and thumbnail system, playlists, channel sections and an upload rhythm you can sustain.' },
      { title: 'Publish', desc: 'Long-form uploads plus Shorts cut from them, so every shoot works twice.' },
      { title: 'Review', desc: 'A monthly YouTube Studio review: views, watch time, average view duration and subscribers gained.' },
    ],
    faqs: [
      {
        q: 'Can you turn our Instagram Reels into YouTube Shorts?',
        a: 'Yes. Most creators we manage publish on both. One shoot is cut vertically for Reels and Shorts and edited long-form for the main channel, so a day of filming feeds both platforms.',
      },
      {
        q: 'What do you report on?',
        a: 'Views, watch time, average view duration, subscribers gained and lost, and which videos brought them, all from YouTube Studio. Journey Without Visa’s report, for example, showed 514 new subscribers in 28 days.',
      },
      {
        q: 'Do you need our Google account password?',
        a: 'No. YouTube lets a channel owner invite managers and editors through channel permissions in YouTube Studio, so you never share your Google password and can remove access whenever you like. [YouTube Help](https://support.google.com/youtube/answer/9481328)',
      },
      {
        q: 'How much does YouTube channel management cost?',
        a: 'It depends on how many long-form videos and Shorts go out each month, whether we also shoot and edit them or only package what you send, and whether you want comment replies. You get a written monthly quote after the free call.',
      },
    ],
    caseIds: ['acdelhivlogs', 'journey'],
    related: ['reels-production', 'instagram-marketing', 'social-media-strategy'],
  },
  {
    slug: 'influencer-marketing',
    name: 'Influencer marketing',
    metaTitle: 'Influencer Marketing Agency in Delhi NCR',
    metaDescription:
      'Influencer campaigns in Delhi NCR: creators checked on real reach, fair rates negotiated, ASCI-compliant briefs and post-campaign reports. Free strategy call.',
    h1: 'Influencer marketing agency in Delhi NCR',
    lede:
      'We shortlist creators whose audience overlaps yours, check their real reach rather than their follower count, handle outreach and rates, then brief and schedule the collaboration. Because we manage creator accounts ourselves, we know what a fair rate looks like and where padded numbers hide.',
    qa: {
      included: {
        q: 'What does an influencer marketing agency do?',
        a: 'We find creators whose audience overlaps yours, check their real reach in their own Insights, and handle outreach and rates. Then we write the brief with the right disclosure, plan dates across platforms, and send you reach, views and clicks for each creator after the campaign.',
      },
      fit: {
        q: 'When does influencer marketing make sense?',
        a: 'When you need reach in one city fast, when your product sells better once someone shows it in use, or when you tried influencers before and couldn’t tell what worked. It doesn’t fit if you want creators to hide that you paid them. Indian rules require a clear label.',
      },
      how: {
        q: 'How do we run an influencer campaign?',
        a: 'We agree who you want to reach and what a good result looks like. Then we shortlist creators on their own Insights, negotiate rates, book dates and write a brief that includes the disclosure. After the posts go live, you get reach, views and clicks for each creator.',
      },
      proof: {
        q: 'Which influencer campaigns have we run?',
        a: 'Wanna Party, an online party-products brand selling since 2011. The brief was awareness, not direct sales, so we ran the page, made Reels around the products and brought in creators to put the brand in front of their audiences. It was a past project, and we don’t publish figures for it.',
      },
      faq: 'Questions about influencer marketing in Delhi NCR',
    },
    outcome:
      'You reach people who already trust someone, at a rate we can tell you is fair.',
    deliverables: [
      'Creator shortlist matched to your audience',
      'Reach and audience-quality checks before outreach',
      'Outreach, negotiation and rate benchmarking',
      'Creative briefs with ASCI-compliant disclosure',
      'Campaign media plan across platforms',
      'Post-campaign performance report',
    ],
    fit: [
      'Launches that need reach in a particular city, fast',
      'Products that sell better when someone shows them in use',
      'Brands that tried influencers before and couldn’t tell what worked',
    ],
    notFit: [
      'You want creators to post without disclosing the partnership. Indian rules don’t allow it.',
    ],
    steps: [
      { title: 'Brief', desc: 'Who you want to reach, where they live and what a good result looks like.' },
      { title: 'Shortlist', desc: 'Creators checked on their own Insights: reach, audience cities and age, and past sponsored posts.' },
      { title: 'Book', desc: 'Rates negotiated, deliverables and dates agreed, and a brief that includes the disclosure.' },
      { title: 'Report', desc: 'Reach, views and clicks per creator, so the next campaign books the ones that worked.' },
    ],
    faqs: [
      {
        q: 'How do I find Instagram influencers in Delhi for my brand?',
        a: 'Start with creators your customers already follow, then check each one’s Insights: audience city and age, reach to non-followers and past sponsored posts. We shortlist Instagram influencers and content creators across Delhi NCR this way and handle outreach and rates.',
      },
      {
        q: 'How do you check an influencer’s audience is real?',
        a: 'We ask for the creator’s own Insights, not just the public follower count: reach, audience cities and age, and how much of their reach comes from non-followers. Instagram says buying likes or using coordinated comment networks can make an account ineligible for recommendations, which is why padded accounts often show many followers and little reach. [Recommendations guidelines](https://help.instagram.com/313829416281232/)',
      },
      {
        q: 'Do influencer posts in India have to be labelled as ads?',
        a: 'Yes. ASCI’s guidelines require a clear label such as Ad, Advertisement, Sponsored, Collaboration or Partnership, or the platform’s paid-partnership tag, and the label must not be buried in a group of hashtags. [ASCI guidelines](https://www.ascionline.in/wp-content/uploads/2023/08/GUIDELINES-FOR-INFLUENCER-ADVERTISING-IN-DIGITAL-MEDIA.pdf) The Department of Consumer Affairs’ 2023 endorsement guidelines say disclosures must be prominent and hard to miss. [Department of Consumer Affairs](https://consumeraffairs.nic.in/sites/default/files/PIB1892527.pdf)',
      },
      {
        q: 'Should we use small or big influencers?',
        a: 'It depends on the goal. Smaller creators with a tight local audience usually suit footfall and product trial; bigger ones suit launch awareness. We shortlist both and compare them on audience match and past reach, not follower count.',
      },
      {
        q: 'How much does an influencer campaign cost?',
        a: 'It comes in two parts. The creators’ own fees depend on their reach and what they post. Our fee covers finding and checking creators, negotiating, briefing and reporting. You get a written quote after the free call, before any creator is booked.',
      },
    ],
    caseIds: ['wanna-party'],
    related: ['reels-production', 'instagram-marketing', 'meta-ads'],
  },
  {
    slug: 'influencer-pr-management',
    name: 'Creator PR & management',
    metaTitle: 'Influencer & Creator Management Agency in Delhi',
    metaDescription:
      'Creator management in Delhi NCR: brand collab deals, event and PR invites, PR packages, media kits and rate cards for Instagram and YouTube creators.',
    h1: 'Influencer PR and creator management in Delhi NCR',
    lede:
      'We handle the business side of being a creator. We pitch you to brands that fit your audience, negotiate the fee, read the contract, get you on the list for launches and openings, and look after the PR packages that land at your door. You keep making content. We keep the inbox moving.',
    qa: {
      included: {
        q: 'What does creator management include?',
        a: 'The business side of being a creator: a media kit and rate card built from your own Insights, brand pitches, replies to collab enquiries, fee negotiation and a contract check, event and launch invites across Delhi NCR, PR packages, and a disclosure check on every paid or gifted post.',
      },
      fit: {
        q: 'Which creators need an influencer management agency?',
        a: 'Creators who get brand DMs but not enough paid deals, food, travel, lifestyle and events creators in Delhi NCR, and anyone tired of quoting a different price every time. If you want to hide that a post was paid for or gifted, we can’t help. ASCI’s rules require a label.',
      },
      how: {
        q: 'How does creator management work?',
        a: 'We go through your Insights, your past collabs and what brands have asked you for. Then we build a media kit, a rate card and a short pitch from your real numbers, reach out to brands, answer incoming enquiries, and track every brief, draft and payment until the collab is live and paid.',
      },
      proof: {
        q: 'Which creators do we manage?',
        a: 'AC Delhi Vlogs, Subh Journey and Journey Without Visa. Between July 2026 and January 2027, AC Delhi Vlogs grew from 336K to 351K Instagram followers and Subh Journey from 15.9K to 26.5K. Journey Without Visa grew from 22.1K to 26K YouTube subscribers between July and September 2026.',
      },
      faq: 'Questions about influencer and creator management',
    },
    outcome:
      'More paid collabs and invites, without living in your DMs.',
    deliverables: [
      'Media kit and rate card built from your own Insights',
      'Brand pitches and replies to collab enquiries',
      'Fee negotiation and a contract check before you sign',
      'Event, launch and opening invites across Delhi NCR',
      'PR package and gifting coordination',
      'A disclosure check on every paid or gifted post',
    ],
    fit: [
      'Creators who get brand DMs but not enough paid deals',
      'Food, travel, lifestyle and events creators in Delhi NCR',
      'Creators tired of quoting a different price every time',
    ],
    notFit: [
      'You want to hide that a post was paid for or gifted. Under ASCI’s rules, free products and invites count too, so they have to be labelled.',
    ],
    steps: [
      { title: 'Audit', desc: 'We go through your Insights, your past collabs and what brands have asked you for.' },
      { title: 'Package', desc: 'A media kit, a rate card and a short pitch, all based on your real numbers.' },
      { title: 'Pitch', desc: 'We reach out to brands and handle incoming enquiries, rates and paperwork.' },
      { title: 'Deliver', desc: 'Dates, briefs, drafts and payments tracked until the collab is live and paid.' },
    ],
    faqs: [
      {
        q: 'What does an influencer management agency do?',
        a: 'It runs the business side of a creator’s account: finding and pitching brands, answering collab requests, negotiating fees, checking contracts and tracking deliverables and payments. For us, it also covers event invites and PR packages, which many Delhi brands use to bring creators through their doors.',
      },
      {
        q: 'Do I have to label a PR package or a free event invite?',
        a: 'Yes. ASCI’s influencer guidelines treat free products, gifts, trips and hotel stays as a material connection, even when the brand sent them without being asked. [ASCI guidelines](https://www.ascionline.in/wp-content/uploads/2023/08/GUIDELINES-FOR-INFLUENCER-ADVERTISING-IN-DIGITAL-MEDIA.pdf) Labels such as Ad, Collaboration, Partnership or Free gift work, and so does Instagram’s Paid partnership tag.',
      },
      {
        q: 'How do you set my rate card?',
        a: 'From your own Insights: average reach, views and saves on recent Reels, plus your audience’s cities and age. We set separate prices for Reels, Stories, YouTube integrations and event visits, so you quote the same way every time.',
      },
      {
        q: 'Can you help if I’m a smaller creator?',
        a: 'Yes, as long as your audience is engaged and local. Plenty of restaurants, cafés and stores in Delhi NCR would rather work with a smaller creator whose followers actually live nearby. To them, reach in the right city matters more than a big follower count.',
      },
      {
        q: 'How do you charge for creator management?',
        a: 'It depends on how many brand deals and events we handle for you each month, and whether we also coordinate PR packages. We explain how we charge on the free call and put it in writing before you sign anything.',
      },
    ],
    caseIds: ['acdelhivlogs', 'subh', 'journey'],
    related: ['influencer-marketing', 'reels-production', 'youtube-management'],
  },
  {
    slug: 'digital-pr',
    name: 'Digital PR & UGC',
    metaTitle: 'Digital PR Agency in Delhi NCR',
    metaDescription:
      'Digital PR for Delhi NCR brands: features on news and online media, influencer PR visits and gifting, and UGC videos for your page and ads. Free strategy call.',
    h1: 'Digital PR agency in Delhi NCR for brands',
    lede:
      'PR gets other people talking about you: a feature on a news or lifestyle site, creators visiting your café or launch, and real customers on camera. We find the story, line up the right media and creators, handle the invites and PR packages, and turn the coverage into content you can post and run as ads.',
    qa: {
      included: {
        q: 'What does a digital PR agency do?',
        a: 'We find the story in your launch or news, write the release and pitch it to news, business and lifestyle websites. We also host creator visits, send PR packages, commission UGC videos with written usage rights, and send you a coverage report with links, reach and views.',
      },
      fit: {
        q: 'Who needs digital PR?',
        a: 'Restaurant, café, store and venue launches in Delhi NCR, brands that need credibility before they spend on ads, and D2C brands that need natural-looking product videos for ads. If you want guaranteed backlinks from paid articles, Google treats those as link spam, so we don’t sell them.',
      },
      how: {
        q: 'How does a digital PR campaign work?',
        a: 'We start with the story: what’s new, why it matters and who needs to hear it. Then we match media, creators and UGC creators to that story and your city, get the features published and the visits hosted, and put the best coverage on your page and into your ads.',
      },
      faq: 'Questions about digital PR and UGC in Delhi NCR',
    },
    outcome:
      'People hear about you from someone other than you.',
    deliverables: [
      'Story angles and press releases for your launch or news',
      'Features on news, business and lifestyle websites',
      'Influencer PR: creator visits, invites and PR packages',
      'UGC videos and photos for your page and your ads',
      'Usage rights agreed in writing for every piece of UGC',
      'A coverage report with links, reach and views',
    ],
    fit: [
      'Restaurant, café, store and venue launches in Delhi NCR',
      'Brands that need credibility before they spend on ads',
      'D2C brands that need natural-looking product videos for ads',
    ],
    notFit: [
      'You want guaranteed backlinks from paid articles. Google treats paid links that pass ranking credit as link spam, so paid features have to carry sponsored or nofollow links.',
    ],
    steps: [
      { title: 'Story', desc: 'What is new, why it matters and who needs to hear about it.' },
      { title: 'Outreach', desc: 'Media, creators and UGC creators matched to the story and the city.' },
      { title: 'Coverage', desc: 'Features published, visits hosted, PR packages delivered and every post labelled.' },
      { title: 'Reuse', desc: 'The best coverage and UGC goes on your page and into your ads.' },
    ],
    faqs: [
      {
        q: 'What is digital PR?',
        a: 'It means getting other people to talk about your brand online: features on news and lifestyle sites, creators sharing their visit, and customers showing your product. It builds trust before people ever see one of your ads.',
      },
      {
        q: 'Are online news features paid?',
        a: 'Some are earned and many are paid placements, and we tell you which is which before you spend anything. Google’s spam policies say links in paid articles and press releases should carry a sponsored or nofollow tag, so we treat paid features as exposure, not as a way to buy rankings. [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)',
      },
      {
        q: 'What is UGC, and can we use it in ads?',
        a: 'User-generated content is video or photos made by real people or by UGC creators, usually shot on a phone with the product in use. You can run it as an ad once the creator grants usage rights. We agree those rights in writing before the shoot, including where and for how long you can use the content.',
      },
      {
        q: 'Is influencer PR the same as influencer marketing?',
        a: 'They are close but not the same. Influencer marketing is a paid campaign with fixed deliverables. Influencer PR usually means invites, visits and gifted products, and creators post if they enjoy the experience. Both still need a label under ASCI’s rules, because free products and invites count as a material connection. [ASCI guidelines](https://www.ascionline.in/wp-content/uploads/2023/08/GUIDELINES-FOR-INFLUENCER-ADVERTISING-IN-DIGITAL-MEDIA.pdf)',
      },
      {
        q: 'How much does digital PR cost?',
        a: 'It depends on the mix: how many media features, whether any of them are paid placements, how many creator visits or PR packages, and how many UGC videos. We tell you which features are earned and which are paid before you spend anything, and you get a written quote after the free call.',
      },
    ],
    caseIds: [],
    related: ['influencer-marketing', 'influencer-pr-management', 'product-shoots'],
  },
  {
    slug: 'product-shoots',
    name: 'Product & event shoots',
    metaTitle: 'Product Photoshoots & Event Shoots in Delhi NCR',
    metaDescription:
      'Product photoshoots, event coverage and on-location Reels shoots across Delhi, Noida and Gurugram. Photos and video from one shoot, raw files included.',
    h1: 'Product photoshoots and event shoots in Delhi NCR',
    lede:
      'We shoot on location across Delhi NCR, from Delhi and Noida to Gurugram, Ghaziabad and Faridabad: product photography, event coverage, teasers and on-location video. You get original footage of your actual product or venue instead of stock images your competitors also use, and the full raw library comes to you.',
    qa: {
      included: {
        q: 'What do product and event shoots include?',
        a: 'Product photography, styled and retouched, on-location video for Reels and ads, event coverage edited the same week, teaser and announcement cutdowns, and the full raw library delivered to you. We plan one shoot day to give you photos, Reels and teasers together.',
      },
      fit: {
        q: 'Who books a product or event shoot?',
        a: 'Online stores and D2C brands that need product photos and Reels together, cafés, stores and venues that want their real space on camera, and events that need edits while people are still talking about them. If you need a large studio set and a film crew, we’re not that team.',
      },
      how: {
        q: 'How does a product shoot work?',
        a: 'We plan every photo and video against where it will run: your feed, Reels, ads or your website. Then we shoot at your store, venue or outdoors with the product in use, retouch the photos, cut the videos into Reels, teasers and ad versions, and hand over the raw library.',
      },
      proof: {
        q: 'Whose products have we shot?',
        a: 'PraGo Outdoors and Saini Telecom. For PraGo, we shoot camping, trekking and riding gear in use and get product shoots and Reels from the same days. For Saini Telecom, we shoot the phones and electronics inside the Delhi store and edit that footage into Reels.',
      },
      faq: 'Questions about product photoshoots and event shoots in Delhi NCR',
    },
    outcome:
      'Your product appears in real footage of itself, not stock imagery your competitors also bought.',
    deliverables: [
      'Product photography, styled and retouched',
      'On-location video shoots for Reels and ads',
      'Event coverage edited the same week',
      'Teaser and announcement cutdowns',
      'Full raw asset library delivered to you',
    ],
    fit: [
      'Online stores and D2C brands that need product photos and Reels together',
      'Cafés, stores and venues that want their real space on camera',
      'Events and launches that need edits while people are still talking about them',
    ],
    notFit: [
      'You need a large studio production with sets and a film crew.',
    ],
    steps: [
      { title: 'Shot list', desc: 'Every photo and video planned against where it will be used: feed, Reels, ads or your website.' },
      { title: 'Shoot', desc: 'At your store, venue or outdoors, with the product shown in use rather than on a white background.' },
      { title: 'Edit', desc: 'Photos retouched, videos cut into Reels, teasers and ad versions.' },
      { title: 'Deliver', desc: 'Final files plus the raw library, organised so your team can find things later.' },
    ],
    faqs: [
      {
        q: 'Where do you shoot?',
        a: 'Across Delhi, Noida, Gurugram, Ghaziabad and Faridabad, at your store, your venue or outdoors. For somewhere further away, ask on the call.',
      },
      {
        q: 'Do we get photos and videos from the same shoot?',
        a: 'Yes. We plan the day so one shoot gives you product photos, Reels and short teasers, which saves booking separate shoots for each.',
      },
      {
        q: 'How fast do event edits come back?',
        a: 'Event coverage is edited the same week, including short teaser cuts you can post while people are still talking about the event.',
      },
      {
        q: 'How much does a product or event shoot cost?',
        a: 'It depends on how many products you need shot or how long the event runs, whether you need photos, video or both, how much editing and retouching each piece needs, and where in Delhi NCR we shoot. You get a written quote after the free call, before the shoot is booked.',
      },
    ],
    caseIds: ['prago', 'saini-telecom'],
    related: ['reels-production', 'instagram-marketing', 'meta-ads'],
  },
  {
    slug: 'social-media-strategy',
    name: 'Strategy, audits & reporting',
    metaTitle: 'Social Media Strategy, Audit & Reporting',
    metaDescription:
      'Social media audits, 90-day strategy and monthly reports from your own Instagram, YouTube, Meta and Google analytics. Delhi NCR agency. Free strategy call.',
    h1: 'Social media strategy, audits and reporting',
    lede:
      'It starts with an audit of your account and your category, then sets content pillars, posting rhythm and the formats worth testing. That becomes a 90-day roadmap with weekly check-ins and a monthly report built from your own platform analytics, so you can check every number we quote.',
    qa: {
      included: {
        q: 'What does a social media audit and strategy include?',
        a: 'An audit of your account, your competitors and your category, then content pillars, a format testing plan and a 90-day roadmap with set review points. Each week we review the numbers on a short call, and each month you get a written report from your own platform analytics.',
      },
      fit: {
        q: 'Who needs a social media strategy instead of full management?',
        a: 'Brands with an in-house team that needs direction more than hands, owners who post regularly but can’t say what’s working, and anyone about to hire an agency who wants an honest baseline first. If you want a 50-page deck, ours fit on a few pages your team will use.',
      },
      how: {
        q: 'How does a social media audit work?',
        a: 'We read your profile, content, formats, competitors and analytics together. Then we set pillars, a posting rhythm and tests for 90 days, tied to a business number such as enquiries or sales, and check in every week. Each monthly report comes from your own dashboards and explains what changes next.',
      },
      proof: {
        q: 'Which accounts do we plan and report for?',
        a: 'AC Delhi Vlogs, Subh Journey and Journey Without Visa. On 2 January 2027, AC Delhi Vlogs had 351K Instagram followers and Subh Journey 26.5K, up from 336K and 15.9K on 1 July 2026. Journey Without Visa had 26K YouTube subscribers on 30 September 2026, up from 22.1K on 1 July. Every number comes from the creators’ own dashboards.',
      },
      faq: 'Questions about social media audits and reporting',
    },
    outcome:
      'You get a plan that changes when the data does, and numbers you can check against your own dashboard.',
    deliverables: [
      'Account, competitor and category audit',
      'Content pillars and a format testing plan',
      '90-day roadmap with set review points',
      'Weekly performance review call',
      'Monthly written report from native platform analytics',
      'Reach, watch time, follower and cost-per-result tracking',
      'What changes next month, and why',
    ],
    fit: [
      'Brands with an in-house team that needs direction more than hands',
      'Owners who post regularly but can’t say what is working',
      'Anyone about to hire an agency who wants an honest baseline first',
    ],
    notFit: [
      'You want a 50-page deck. Ours fit on a few pages your team will actually use.',
    ],
    steps: [
      { title: 'Audit', desc: 'Profile, content, formats, competitors and your analytics, read together.' },
      { title: 'Roadmap', desc: 'Pillars, rhythm and tests for 90 days, tied to a business number such as enquiries or sales.' },
      { title: 'Weekly check-in', desc: 'A short call on what moved, what didn’t and what we are changing.' },
      { title: 'Monthly report', desc: 'Written from your own dashboards, with the next month’s changes explained.' },
    ],
    faqs: [
      {
        q: 'What does a social media audit cover?',
        a: 'Your profile and bio, what you post and how often, which formats reach non-followers, how the leading accounts in your category post, and what your analytics say about reach, watch time and followers. You get a short written plan, not just a score.',
      },
      {
        q: 'What reporting do you provide, and how often?',
        a: 'A weekly numbers review and a monthly deep-dive, both built from your own account analytics rather than screenshots we chose. Reports cover reach, views, watch time, follower and subscriber movement, engagement and, where ads run, spend against cost per result.',
      },
      {
        q: 'Which numbers actually matter?',
        a: 'The ones tied to the business: enquiries, sales, bookings. On the platform side, reach to non-followers, watch time and shares tell you whether content is travelling. Follower count on its own tells you very little.',
      },
      {
        q: 'How much does a social media audit cost?',
        a: 'It depends on how many accounts and platforms we cover, and whether the reports also include ad accounts. You get a written quote after the free call, before any work starts.',
      },
    ],
    caseIds: ['acdelhivlogs', 'subh', 'journey'],
    related: ['instagram-marketing', 'meta-ads', 'google-ads'],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

// ── Client results ──────────────────────────────────────────────────

export interface Metric {
  value: string;
  label: string;
}

export interface PortfolioItem {
  id: string;
  /** Display name. */
  client: string;
  /** Instagram username without the @. */
  handle: string;
  /** Profile photo from the client’s own Instagram, saved in /public/clients. */
  avatar: string;
  profiles: { label: 'Instagram' | 'YouTube'; url: string }[];
  category: string;
  /** Two or three words for tight spaces (hero card). */
  short: string;
  platform: 'Instagram' | 'Instagram + YouTube' | 'YouTube';
  kind: 'Creator' | 'Business';
  goal: ResultGoal;
  status: 'Active' | 'Past';
  description: string;
  detail: string;
  /** Date this client's figures were recorded, when newer than RESULTS_AS_OF. */
  asOf?: string;
  /** Headline figures, current at `asOf` (or at hand-over for past clients). */
  metrics: Metric[];
  /** Before → after, from our own earlier published snapshot or hand-over records. */
  growth: Growth[];
  services: string[];
  /** The case told in four steps for the story view. Facts only, taken from `detail` and the figures above. */
  story: Story;
  /** Dashboard screenshots shared by the client. Empty until supplied; the story view shows them when present. */
  shots?: { src: string; alt: string; caption: string }[];
}

export interface Story {
  /** Where the account stood when we started. */
  start: string;
  /** What the client needed. */
  job: string;
  /** What we changed, one action per line. */
  did: string[];
  /** Where it stands now, dated. */
  outcome: string;
}

export type ResultGoal = 'sales' | 'awareness' | 'creator';

export const GOAL_LABEL: Record<ResultGoal, string> = {
  sales: 'Sales growth',
  awareness: 'Brand awareness',
  creator: 'Creator growth',
};

export interface Growth {
  label: string;
  from: number;
  to: number;
  fromText: string;
  toText: string;
  period: string;
}

/** "2.5×" when the result at least doubled, otherwise "+62%". Always rounded down. */
export function growthChange(g: Growth): string {
  const r = g.to / g.from;
  if (r >= 2) return `${Math.floor(r * 10) / 10}×`;
  return `+${Math.floor((r - 1) * 100)}%`;
}

/** Date the current figures were recorded (client dashboards + public counts). */
export const RESULTS_AS_OF = '2026-09-30';
/** Date our earlier snapshot was first published on this site. */
const JUL = 'Jul → Sep 2026';

/**
 * Client results, published with permission. Current figures: each client's
 * Instagram professional dashboard or YouTube Studio, recorded 30 Sep 2026;
 * follower and subscriber counts cross-checked against the public profiles
 * the same day. "Before" figures: the snapshot this site first published on
 * 1 Jul 2026, or the follower count when we took the account over.
 * To add a client, append an entry: /case-studies, the homepage, service
 * pages, schema and /llms.txt all follow.
 */
export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'saini-telecom',
    client: 'Saini Telecom',
    handle: 'saini_telecom__',
    avatar: '/clients/saini-telecom.webp',
    profiles: [{ label: 'Instagram', url: 'https://www.instagram.com/saini_telecom__/' }],
    category: 'Mobile phone and electronics store, Delhi',
    short: 'Mobile store, Delhi',
    platform: 'Instagram',
    kind: 'Business',
    goal: 'sales',
    status: 'Active',
    description:
      'Delhi mobile, electronics and LED TV store. From 400 to 20K Instagram followers since 21 May 2026.',
    detail:
      'A local store, so the job is enquiries and footfall. We took the account over at 400 followers on 21 May 2026. We run the page, shoot the phones and electronics in the store, and edit them into Reels. On 19 November 2026 it passed 5.5M views in the last 30 days, and by 2 January 2027 it had 20K followers.',
    asOf: '2027-01-02',
    metrics: [
      { value: '5.5M+', label: 'Views in 30 days (19 Nov 2026)' },
      { value: '20K', label: 'Instagram followers' },
    ],
    growth: [{ label: 'Followers', from: 400, to: 20_000, fromText: '400', toText: '20K', period: 'May 2026 → Jan 2027' }],
    services: ['instagram-marketing', 'reels-production', 'product-shoots'],
    story: {
      start: 'The page had 400 followers when we took it over on 21 May 2026.',
      job: 'Bring enquiries and walk-in customers to a mobile, electronics and LED TV store in Delhi.',
      did: ['We run the Instagram page day to day.', 'We shoot the phones and electronics inside the store.', 'We edit that footage into Reels.'],
      outcome: 'On 19 November 2026 the page passed 5.5M views in the last 30 days. On 2 January 2027 it had 20K followers.',
    },
  },
  {
    id: 'big-discount-mart',
    client: 'Big Discount Mart',
    handle: 'bigdiscountmartofficial',
    avatar: '/clients/big-discount-mart.webp',
    profiles: [{ label: 'Instagram', url: 'https://www.instagram.com/bigdiscountmartofficial/' }],
    category: 'Discount and gift store, Nangloi, Delhi',
    short: 'Discount store, Delhi',
    platform: 'Instagram',
    kind: 'Business',
    goal: 'sales',
    status: 'Past',
    description:
      'Discount store for gifts and everyday brands in Nangloi, Delhi. Taken from 800 to 10.8K followers between 4 May and 14 July 2026.',
    detail:
      'We picked the account up at 800 followers on 4 May 2026 and handed it back at 10.8K on 14 July 2026. We ran the page and shot and edited Reels of the store and its deals, so local followers knew what was on offer before they visited.',
    metrics: [
      { value: '10.8K+', label: 'Followers at hand-over' },
    ],
    growth: [{ label: 'Followers', from: 800, to: 10_800, fromText: '800', toText: '10.8K', period: 'May → Jul 2026' }],
    services: ['instagram-marketing', 'reels-production'],
    story: {
      start: 'The page had 800 followers when we picked it up on 4 May 2026.',
      job: 'Show local shoppers in Nangloi what the store has on offer before they visit.',
      did: ['We ran the page.', 'We shot and edited Reels of the store and its deals.'],
      outcome: 'We handed the page back on 14 July 2026 with 10.8K followers.',
    },
  },
  {
    id: 'prago',
    client: 'PraGo Outdoors',
    handle: 'prago.outdoors',
    avatar: '/clients/prago.webp',
    profiles: [{ label: 'Instagram', url: 'https://www.instagram.com/prago.outdoors/' }],
    category: 'Camping, trekking and riding gear store',
    short: 'Outdoor gear store',
    platform: 'Instagram',
    kind: 'Business',
    goal: 'sales',
    status: 'Active',
    description:
      'Camping, trekking, hiking and riding gear. Instagram built to sell products, not to collect likes.',
    detail:
      'The brief is sales, so gear is shot in use rather than on white backgrounds, and the page is built to send people to the store rather than to collect followers. Product shoots and Reels come from the same shoot days. We started on 10 October 2025, when the page had about 4.4K followers and very little reach. By 1 July 2026 it had 14K followers and 3.1M views a month; on 2 January 2027 it had 45.5K followers, after passing 6M views in 30 days on 19 November 2026.',
    asOf: '2027-01-02',
    metrics: [
      { value: '6M+', label: 'Views in 30 days (19 Nov 2026)' },
      { value: '45.5K', label: 'Instagram followers' },
    ],
    growth: [
      { label: 'Followers', from: 4_400, to: 45_500, fromText: '4.4K', toText: '45.5K', period: 'Oct 2025 → Jan 2027' },
      { label: 'Views in 30 days', from: 3_100_000, to: 6_000_000, fromText: '3.1M', toText: '6M+', period: 'Jul → Nov 2026' },
    ],
    services: ['instagram-marketing', 'reels-production', 'product-shoots'],
    story: {
      start: 'When we started on 10 October 2025, the page had about 4.4K followers and very little reach. On 1 July 2026 it had 14K followers and 3.1M views a month.',
      job: 'Sell camping, trekking and riding gear, not collect likes.',
      did: ['We shoot the gear in use, not on white backgrounds.', 'We get product shoots and Reels from the same shoot days.', 'We build the page to send people to the store.'],
      outcome: 'On 19 November 2026 the page passed 6M views in 30 days. On 2 January 2027 it had 45.5K followers.',
    },
  },
  {
    id: 'acdelhivlogs',
    client: 'AC Delhi Vlogs',
    handle: 'acdelhivlogs',
    avatar: '/clients/acdelhivlogs.webp',
    profiles: [
      { label: 'Instagram', url: 'https://www.instagram.com/acdelhivlogs/' },
      { label: 'YouTube', url: 'https://www.youtube.com/@acdelhivlogs' },
    ],
    category: 'Events, places and travel in Delhi NCR',
    short: 'Delhi NCR creator',
    platform: 'Instagram + YouTube',
    kind: 'Creator',
    goal: 'creator',
    status: 'Active',
    description:
      'Creator covering events, places, travel and adventure across Delhi NCR. The largest account we work on.',
    detail:
      'Content strategy, shooting and editing for Instagram and YouTube at once. Reels bring the reach and the channel holds the watch time, so each shoot is planned for both. Between July 2026 and January 2027 the account added 15K Instagram followers, and by 30 September 2026 it had crossed 100K YouTube subscribers.',
    asOf: '2027-01-02',
    metrics: [
      { value: '351K', label: 'Instagram followers' },
      { value: '101K', label: 'YouTube subscribers (30 Sep 2026)' },
    ],
    growth: [
      { label: 'Instagram followers', from: 336_000, to: 351_000, fromText: '336K', toText: '351K', period: 'Jul 2026 → Jan 2027' },
      { label: 'YouTube subscribers', from: 96_600, to: 101_000, fromText: '96.6K', toText: '101K', period: JUL },
    ],
    services: ['social-media-strategy', 'reels-production', 'youtube-management', 'influencer-pr-management'],
    story: {
      start: 'On 1 July 2026 the creator had 336K Instagram followers and 96.6K YouTube subscribers.',
      job: 'Grow one creator on Instagram and YouTube at the same time.',
      did: ['We plan the content strategy.', 'We plan every shoot for both platforms: Reels bring the reach, YouTube holds the watch time.', 'We shoot and edit the videos.'],
      outcome: 'On 2 January 2027 the creator had 351K Instagram followers. On 30 September 2026 the channel had 101K YouTube subscribers.',
    },
  },
  {
    id: 'subh',
    client: 'Subh Journey',
    handle: 'the_subh_journey',
    avatar: '/clients/subh.webp',
    profiles: [{ label: 'Instagram', url: 'https://www.instagram.com/the_subh_journey/' }],
    category: 'Travel, stories and events in Delhi NCR',
    short: 'Travel creator',
    platform: 'Instagram',
    kind: 'Creator',
    goal: 'creator',
    status: 'Active',
    description: 'Reel creator covering travel, stories, events and Delhi NCR.',
    detail:
      'Content strategy plus shooting and editing for Instagram Reels. The focus is Reels that travel beyond the existing audience, and it shows in the follower count: 15.9K in July 2026, 26.5K in January 2027.',
    asOf: '2027-01-02',
    metrics: [{ value: '26.5K', label: 'Instagram followers' }],
    growth: [{ label: 'Instagram followers', from: 15_900, to: 26_500, fromText: '15.9K', toText: '26.5K', period: 'Jul 2026 → Jan 2027' }],
    services: ['social-media-strategy', 'reels-production', 'instagram-marketing', 'influencer-pr-management'],
    story: {
      start: 'On 1 July 2026 the creator had 15.9K Instagram followers.',
      job: 'Get Reels seen by people outside the existing audience.',
      did: ['We plan the content strategy.', 'We shoot and edit the Reels.'],
      outcome: 'On 2 January 2027 the creator had 26.5K Instagram followers.',
    },
  },
  {
    id: 'journey',
    client: 'Journey Without Visa',
    handle: 'journey_without_visa',
    avatar: '/clients/journey.webp',
    profiles: [
      { label: 'Instagram', url: 'https://www.instagram.com/journey_without_visa/' },
      { label: 'YouTube', url: 'https://www.youtube.com/@journeywithoutvisa' },
    ],
    category: 'Travel, places, events and food',
    short: 'Travel creator',
    platform: 'Instagram + YouTube',
    kind: 'Creator',
    goal: 'creator',
    status: 'Active',
    description: 'Creator covering new places, events, travel, lifestyle and food on Instagram and YouTube.',
    detail:
      'Content strategy, shooting and editing, with the same footage cut as Reels for Instagram and as longer videos for YouTube. The channel is where the growth is: 22.1K subscribers in July, 26K now.',
    metrics: [
      { value: '26K', label: 'YouTube subscribers' },
      { value: '12K', label: 'Instagram followers' },
    ],
    growth: [
      { label: 'YouTube subscribers', from: 22_100, to: 26_000, fromText: '22.1K', toText: '26K', period: JUL },
      { label: 'Instagram followers', from: 10_600, to: 12_000, fromText: '10.6K', toText: '12K', period: JUL },
    ],
    services: ['social-media-strategy', 'reels-production', 'youtube-management', 'influencer-pr-management'],
    story: {
      start: 'On 1 July 2026 the creator had 22.1K YouTube subscribers and 10.6K Instagram followers.',
      job: 'Grow a travel and food creator on YouTube and Instagram from the same footage.',
      did: ['We plan the content strategy.', 'We shoot and edit the videos.', 'We cut the same footage as Reels for Instagram and as longer videos for YouTube.'],
      outcome: 'On 30 September 2026 the creator had 26K YouTube subscribers and 12K Instagram followers.',
    },
  },
  {
    id: 'wanna-party',
    client: 'Wanna Party',
    handle: 'wannaparty.in',
    avatar: '/clients/wanna-party.webp',
    profiles: [{ label: 'Instagram', url: 'https://www.instagram.com/wannaparty.in/' }],
    category: 'Party supplies brand, online since 2011',
    short: 'Party supplies brand',
    platform: 'Instagram',
    kind: 'Business',
    goal: 'awareness',
    status: 'Past',
    description: 'Online party-products brand. A brand-awareness brief: more people knowing the name.',
    detail:
      'The goal was awareness, not direct sales. We ran the page, shot and edited Reels around the products, and brought in creators to put the brand in front of their audiences.',
    metrics: [],
    growth: [],
    services: ['instagram-marketing', 'reels-production', 'influencer-marketing'],
    story: {
      start: 'An online party-products brand, selling since 2011.',
      job: 'Get more people to know the name. The brief was awareness, not direct sales.',
      did: ['We ran the page.', 'We shot and edited Reels around the products.', 'We brought in creators to put the brand in front of their audiences.'],
      outcome: 'This was a past brand-awareness project. We do not publish figures for it.',
    },
  },
];

/** Date of the newest figure on the site (an account can be updated after RESULTS_AS_OF). */
export const RESULTS_LATEST: string = PORTFOLIO.reduce((d, p) => (p.asOf && p.asOf > d ? p.asOf : d), RESULTS_AS_OF);

export const PORTFOLIO_NOTE =
  'From each client’s own Instagram or YouTube analytics, published with permission. Instagram followers for PraGo Outdoors, Saini Telecom, AC Delhi Vlogs and Subh Journey: 2 Jan 2027. PraGo and Saini views: 19 Nov 2026. Everything else: 30 Sep 2026. Follower counts checked against the public profiles.';

/**
 * Headline figures, each traceable to PORTFOLIO:
 *  - 11M+  = PraGo 6M+ + Saini Telecom 5.5M+ views, each account's last 30 days on 19 Nov 2026 = 11.5M, rounded down.
 *  - 580K+ = active accounts: 45.5 + 20 + 351 + 101 + 26.5 + 12 + 26 = 582K.
 *  - 50× = Saini Telecom, 400 → 20,000 followers, 21 May 2026 → 2 Jan 2027.
 */
export const STATS: Metric[] = [
  { value: '11M+', label: 'Views on two retail accounts we run, each over its latest 30 days' },
  { value: '580K+', label: 'Followers and subscribers on the accounts we manage' },
  { value: '50×', label: 'Saini Telecom’s followers since 21 May 2026 (400 → 20K)' },
  { value: `${PORTFOLIO.length}`, label: 'Brands and creators with published results' },
];

export const RESULTS_FAQS: Faq[] = [
  {
    q: 'Can a social media agency really increase Instagram followers and sales?',
    a: 'Yes, but not on a promise. Saini Telecom went from 400 to 20K followers between May 2026 and January 2027, Big Discount Mart from 800 to 10.8K between 4 May and 14 July 2026, and PraGo Outdoors from about 4.4K (October 2025) to 45.5K (January 2027) while passing 6M views a month. Results depend on your product, content and consistency, so we don’t guarantee numbers.',
  },
  {
    q: 'How long does it take to see results on Instagram?',
    a: 'The first month sets up the content and tests formats. How quickly reach moves after that depends on the account, the product and how consistently it posts. Big Discount Mart went from 800 to 10.8K followers between 4 May and 14 July 2026, but that is one account, not a promise.',
  },
  {
    q: 'Where do these numbers come from?',
    a: 'From each client’s own Instagram professional dashboard or YouTube Studio, shared with permission. Instagram followers for PraGo Outdoors, Saini Telecom, AC Delhi Vlogs and Subh Journey are from 2 January 2027, PraGo and Saini views from 19 November 2026, and everything else from 30 September 2026. Follower and subscriber counts were checked against the public profiles. The “before” figures are the follower count when we started with an account, or the ones this site published on 1 July 2026.',
  },
  {
    q: 'Do you work with influencers and content creators?',
    a: 'Yes. For AC Delhi Vlogs, Subh Journey and Journey Without Visa we handle content strategy, shooting and editing for Instagram and YouTube. AC Delhi Vlogs has 351K Instagram followers and 101K YouTube subscribers.',
  },
];

// ── Homepage sections ──────────────────────────────────────────────

export interface Pain {
  problem: string;
  answer: string;
  href: string;
  cta: string;
}

/**
 * Homepage hero. The H1 keeps the SEO phrase; `line` is the display line under
 * it (Instagram-first wording, pending owner confirmation).
 */
/** One stage of the homepage growth engine. `from` names the page whose `outcome` line describes it. */
export interface PipelineStage {
  stage: string;
  from?: { kind: 'service' | 'automation'; slug: string };
  /** Used when no page describes the stage. */
  desc?: string;
  links: { href: string; label: string }[];
}

/**
 * Homepage section 2. It ends at the enquiry, not the sale: sales happen in
 * the client's business and are not something we measure or publish.
 */
export const GROWTH_ENGINE = {
  eyebrow: 'How it fits together',
  title: 'How Reels, ads, DMs and WhatsApp turn into enquiries',
  intro: 'Every part we run feeds the next one, from the Reel that gets seen to the chat that turns into an enquiry.',
  stages: [
    { stage: 'Reel', from: { kind: 'service', slug: 'reels-production' }, links: [{ href: '/services/reels-production', label: 'Reels production' }] },
    {
      stage: 'Reach',
      from: { kind: 'service', slug: 'meta-ads' },
      links: [
        { href: '/services/meta-ads', label: 'Meta ads' },
        { href: '/guides/instagram-reels-reach', label: 'How Reels reach works' },
      ],
    },
    { stage: 'Engagement', from: { kind: 'service', slug: 'instagram-marketing' }, links: [{ href: '/services/instagram-marketing', label: 'Page management' }] },
    {
      stage: 'DM',
      from: { kind: 'automation', slug: 'instagram-comment-to-dm' },
      links: [
        { href: '/automation/instagram-comment-to-dm', label: 'Comment-to-DM' },
        { href: '/automation/instagram-dm-auto-reply', label: 'DM auto-reply' },
      ],
    },
    { stage: 'WhatsApp', from: { kind: 'automation', slug: 'whatsapp-automation' }, links: [{ href: '/automation/whatsapp-automation', label: 'WhatsApp automation' }] },
    {
      stage: 'Enquiry',
      desc: 'The conversation reaches you on WhatsApp, a call or the form, with the context of what they watched and asked.',
      links: [{ href: '#get-started', label: 'Start yours' }],
    },
  ] satisfies PipelineStage[],
} as const;

export const HOW_WE_WORK = {
  eyebrow: 'How we work',
  title: 'How we run your social media, step by step',
  intro: 'Four steps, the same for every account. You see and approve each one.',
} as const;

/** Homepage section 5: the seven services shown as tiles. Everything else is listed below them. */
export const CONTROL_ROOM = {
  eyebrow: 'Services',
  title: 'Social media services, run by one team',
  intro: 'Content, page management, ads and automation, delivered together so each one makes the others work harder.',
  tiles: [
    { label: 'Reels', href: '/services/reels-production', icon: 'clapperboard' },
    { label: 'Social media management', href: '/services/instagram-marketing', icon: 'layout-grid' },
    { label: 'Meta Ads', href: '/services/meta-ads', icon: 'megaphone' },
    { label: 'Influencers', href: '/services/influencer-marketing', icon: 'users' },
    { label: 'DM automation', href: '/automation/instagram-comment-to-dm', icon: 'message-circle' },
    { label: 'WhatsApp', href: '/automation/whatsapp-automation', icon: 'whatsapp' },
    { label: 'Production', href: '/services/product-shoots', icon: 'camera' },
  ],
} as const;

export const FOUNDERS_SECTION = {
  eyebrow: 'Who you work with',
  title: 'You don’t talk to an account manager. You talk to the people running the growth.',
  intro: 'The founders run the accounts and answer the phone.',
} as const;

export const FINAL_CTA = {
  title: 'Let’s scale your Instagram.',
  intro: 'Tell us about your brand. We look at your account, tell you what we would change first, and you decide if we should do it.',
  cta: 'Book a free strategy call',
} as const;

export const PAINS: Pain[] = [
  {
    problem: 'You post regularly, but reach never leaves your followers.',
    answer: 'We edit Reels for watch time and shares, two of the signals Instagram’s head has said matter most.',
    href: '/services/reels-production',
    cta: 'Reels production',
  },
  {
    problem: 'Money goes into ads, but the enquiries don’t come back.',
    answer: 'We fix your conversion tracking first, then test new ad creative every week on Meta and Google and keep what lowers your cost per lead.',
    href: '/services/meta-ads',
    cta: 'Meta ads',
  },
  {
    problem: 'Nobody on the team has time to shoot, post and reply.',
    answer: 'We run the page day to day. You approve the plan once a month.',
    href: '/services/instagram-marketing',
    cta: 'Page management',
  },
];

export const PROCESS: Step[] = [
  {
    title: 'Audit',
    desc: 'We study your current presence, your audience and what already works in your category, before writing a single post.',
  },
  {
    title: 'Plan',
    desc: 'A 90-day roadmap: content pillars, posting rhythm, visual style and the ads plan, tied to your business goal.',
  },
  {
    title: 'Launch',
    desc: 'Content goes live, campaigns start and replies begin from day one. You see everything before it posts.',
  },
  {
    title: 'Measure and scale',
    desc: 'Weekly reviews and a monthly deep-dive. What works gets more budget and more versions. What doesn’t work gets cut.',
  },
];

export interface Principle {
  title: string;
  desc: string;
}

export const PRINCIPLES: Principle[] = [
  {
    title: 'You own everything',
    desc: 'Accounts, ad accounts, logins and every piece of content stay in your name. If we part ways, all of it stays with you.',
  },
  {
    title: 'Numbers you can check',
    desc: 'Reports come from your own Instagram, YouTube, Meta and Google dashboards, not screenshots we picked.',
  },
  {
    title: 'A small book of accounts',
    desc: 'We take on a deliberately small number of clients, so yours is never one of fifty.',
  },
  {
    title: 'You talk to the founders',
    desc: 'No account manager passing messages along. The two people who do the work answer the phone.',
  },
];

// ── FAQs ───────────────────────────────────────────────────────────

export const FAQS: Faq[] = [
  {
    q: 'What does Social ScaleX do for a brand?',
    a: 'We run your social media end to end: strategy, shooting and editing Reels and Shorts, posting, replies, paid campaigns on Meta and Google, and a monthly report from your own analytics. You approve the direction; we handle the daily work.',
  },
  {
    q: 'Which platforms do you manage?',
    a: 'Instagram, Facebook and YouTube for content and page management, plus paid campaigns on Meta and Google Ads. We deliberately don’t spread across ten platforms. One Instagram account we work on has 351K followers, and one YouTube channel has 101K subscribers.',
  },
  {
    q: 'How long until we see real growth?',
    a: 'The first 30 days are setup and testing: audit, content pillars and finding what your audience responds to. After that, we judge progress month by month in your own Insights; how fast it comes depends on your product, your content and how often you post. Anyone promising viral results in week one is guessing with your money.',
  },
  {
    q: 'Do you work with businesses or only creators?',
    a: 'Both. Our published work includes travel creators and an outdoor-gear store whose Instagram now drives product sales. If your customers are on Instagram, Facebook or YouTube, the same approach applies.',
  },
  {
    q: 'Who owns the accounts and the content?',
    a: 'You do, always. Accounts stay in your name, logins stay with you, and every Reel, post and ad we make belongs to your brand. If we stop working together, everything stays with you, including the strategy documents.',
  },
  {
    q: 'Where are you based, and do you work remotely?',
    a: 'We are a social media marketing agency based in Delhi NCR, and most shoots happen across Delhi, Noida and Gurugram. Page management, ads and reporting run remotely, so we work with brands from anywhere in India.',
  },
  {
    q: 'How much does social media marketing cost?',
    a: 'It depends on the scope: how many platforms, how much original shooting, and whether ads run alongside organic content. We price it on the free strategy call instead of publishing a rate card, because a creator who needs Reels and a store that needs shoots plus ads are different jobs. Ad budgets are always separate and paid by you directly. The one fixed price is Instagram comment-to-DM automation at ₹99 a month.',
  },
  {
    q: 'What makes Social ScaleX different from other agencies?',
    a: 'We publish real client numbers with permission instead of general claims, we run a small number of accounts, and you keep ownership of every account and asset. Reports come from your own platform analytics, so you can verify anything we tell you.',
  },
];

export const CONTACT_FAQS: Faq[] = [
  {
    q: 'What happens on the free strategy call?',
    a: 'A short conversation about your business, your current accounts and what you want from them. We tell you what we would change first and whether we are the right fit. No pitch deck.',
  },
  {
    q: 'How quickly will you get back to me?',
    a: 'We usually call back within a few hours during business hours. For something urgent, call or WhatsApp us directly.',
  },
  {
    q: 'Do I need to prepare anything?',
    a: 'Nothing formal. Your Instagram handle or website lets us look before the call. If you run ads, a rough idea of your current monthly spend helps.',
  },
];

// ── Contact ────────────────────────────────────────────────────────

export const CONTACT_OFFER = {
  heading: 'Book a free strategy call',
  intro:
    'Your first strategy call is free. No pitch decks, no pressure: an honest conversation about what growth looks like for your brand.',
  callbackNote: 'We usually call back within a few hours, during business hours.',
} as const;

export const NEXT_STEPS: Step[] = [
  { title: 'You send your details', desc: 'Name, number and what you need. Thirty seconds.' },
  { title: 'We look at your accounts', desc: 'Share your handle or website and we look at it before we call.' },
  { title: 'We call you back', desc: 'Usually within a few hours, during business hours.' },
];

const PROPER = /^(Instagram|Meta|Google|YouTube|Reels|Facebook|WhatsApp)\b|^[A-Z]{2}/;

/** A service name as it reads mid-sentence: “influencer marketing”, but “Google Ads”. */
export function inSentence(name: string): string {
  return PROPER.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1);
}
