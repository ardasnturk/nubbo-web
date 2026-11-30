import type { BaseDictionary } from "./types";

export const en: BaseDictionary = {
  meta: {
    title: "{app} – Kids Games, Stories & Sleep Sounds for iPhone and iPad",
    description:
      "{app} is a calm, ad-free kids app for ages 2 to 10: 14 brain games, 52 stories read aloud, bedtime stories, lullabies and real sleep sounds, a question corner and an AI story maker. Six languages, a locked kid mode, and everything stays on your device.",
  },
  nav: {
    features: "Features",
    games: "Games",
    stories: "Stories",
    sleep: "Sleep",
    pro: "Pro",
    privacy: "Safety",
    faq: "FAQ",
    download: "Download",
    comingSoon: "Coming soon",
    language: "Language",
    menu: "Menu",
    skip: "Skip to content",
  },
  appStore: { small: "Download on the", large: "App Store", soonSmall: "Coming soon to the", soonLarge: "App Store" },
  footer: {
    tagline: "Games, stories and sleep sounds for children aged 2 to 10, with Nubbo the cloud puppy. No ads, no accounts, no tracking.",
    product: "Product",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    support: "Support",
    rights: "All rights reserved.",
    trademarks: "Apple, iPhone, iPad, Face ID, Apple Intelligence and App Store are trademarks of Apple Inc.",
  },
  legal: {
    updated: "Last updated: November 28, 2026",
    back: "Back to home",
    privacyTitle: "Privacy Policy",
    privacyIntro:
      "This policy explains how the {app} app for iPhone and iPad (“{app}”, “the app”), developed by {developer}, handles information. {app} is made for children aged 2 to 10 and the grown-ups who look after them. In short: everything about your children stays on your device. The app has no accounts, no ads, no analytics and no tracking, and the developer runs no server. Information leaves the device only for purchases of {app} Pro and when a grown-up downloads the optional natural voice.",
    privacySections: [
      {
        title: "1. Data we collect",
        paragraphs: [
          "The developer does not collect or receive any personal data, from children or from grown-ups. {app} has no sign-up, no user accounts, no ads, no analytics and no tracking, and it does not use the advertising identifier.",
          "What you enter in the app stays in a database on your device: each child's first name or nickname, age and avatar, what they played, read and listened to, stickers, drawings, saved stories and the rules you set (daily limits, bedtime, which worlds are open). The parent PIN is stored only as a salted hash in the device's Keychain. Face ID is handled by iOS; {app} never sees your face data.",
        ],
      },
      {
        title: "2. Children's privacy",
        paragraphs: [
          "{app} is in the Kids category of the App Store. Children cannot buy anything, open links, change settings or leave kid mode: all of this sits in the grown-up area, behind Face ID or the parent PIN. There are no chats, no sharing, no social features and no links out of the app in the children's part.",
          "Because we collect no personal information from children, there is nothing for us to share, sell or delete. A parent can remove a child and all of their progress in the grown-up area at any time.",
        ],
      },
      {
        title: "3. Apple Intelligence",
        paragraphs: [
          "On devices with Apple Intelligence, new stories in the Story Maker and answers in “Why, {app}?” can be written by Apple's on-device model. The child's choices and questions are processed on the device and are not sent to the developer or to anyone else. Typing free questions is off unless a grown-up turns it on. Everything the model writes passes a child-safety filter on the device; on other devices the app uses its own offline storybook.",
        ],
      },
      {
        title: "4. Natural voice",
        paragraphs: [
          "{app} can read aloud with the iPhone's built-in voices or with an optional natural voice. If a grown-up downloads the natural voice, the app downloads a public voice model file from GitHub (github.com), where the k2-fsa/sherpa-onnx project publishes it. Nothing about you or your children is sent with this request; as with any download, GitHub can see your IP address. The voice is generated on your device.",
        ],
      },
      {
        title: "5. Purchases and RevenueCat",
        paragraphs: [
          "{app} Pro is offered as an in-app purchase: a monthly or yearly auto-renewing subscription, or a one-time lifetime purchase. Purchases are processed by Apple through your Apple Account; the developer never receives your payment details.",
          "To know whether Pro is active, the app uses RevenueCat, a third-party purchase service. RevenueCat receives purchase and transaction information and an anonymous app user ID. It does not receive names, ages, what your children do in the app or anything else you enter, and it is not used for advertising or tracking. RevenueCat's privacy policy: https://www.revenuecat.com/privacy",
          "The free tries in every world are counted on your device.",
        ],
      },
      {
        title: "6. Backups and deleting data",
        paragraphs: [
          "{app} does not use iCloud sync. Like other apps, its data can be included in your device's own iCloud or computer backup if you have those turned on; that is handled by Apple.",
          "In the grown-up area you can remove a child with all of their progress, remove the voice download, or erase all data (every child, their progress, stories and drawings, and the PIN). Deleting the app also removes everything it stored on your device. Subscriptions are managed and cancelled in your Apple Account settings.",
        ],
      },
      {
        title: "7. Changes and contact",
        paragraphs: ["If this policy changes, we will update this page and the date above. Questions? Write to {email}."],
      },
    ],
    termsTitle: "Terms of Use",
    termsIntro:
      "{app} is licensed to you under Apple's Standard Licensed Application End User License Agreement (EULA), together with the following terms, including the use restrictions of the natural voice model.",
    termsSections: [
      {
        title: "1. License",
        paragraphs: ["Your use of {app} is governed by Apple's Standard EULA: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"],
      },
      {
        title: "2. {app} Pro, subscriptions and purchases",
        paragraphs: [
          "Every world (Games, Stories, Create, Wonder and Sleep) can be tried three times for free on each device. {app} Pro unlocks everything: all games and levels, the full story library, the Story Maker, all sleep sounds and lullabies.",
          "Pro is available as a monthly or yearly auto-renewing subscription, or as a one-time lifetime purchase. The yearly plan may start with a free week. The price of each plan is shown in the app before you buy, and payment is charged to your Apple Account when you confirm. Any unused part of a free trial ends when you buy a subscription.",
          "Subscriptions renew automatically at the end of each period until you cancel. To avoid being charged for the next period, cancel at least 24 hours before it ends, in your Apple Account settings. Deleting the app does not cancel a subscription. Refunds are handled by Apple. Restore Purchases in the grown-up area restores Pro on a device signed in to the same Apple Account.",
        ],
      },
      {
        title: "3. For grown-ups",
        paragraphs: [
          "{app} is designed to be used by children with a grown-up nearby. Grown-ups decide which worlds are open, how long and when a child can play, and whether AI features are on. Answers and stories are written for children and simplified; they are not medical, safety or educational advice. Stories and answers made with Apple Intelligence are generated and filtered on the device but may still contain mistakes.",
        ],
      },
      {
        title: "4. Natural voice and its license",
        paragraphs: [
          "The optional natural voice is produced by an AI model, Supertonic 3 by Supertone Inc., run on your device with sherpa-onnx. The voice is computer-generated, not a recording of a person. The model is licensed under the BigScience OpenRAIL-M license, and your use of it through {app} is subject to that license, including its use restrictions. A full copy of the license is in the app under Grown-ups › About & privacy.",
          "Under those restrictions you may not use the model or its output: in any way that violates applicable law; to exploit, harm or attempt to exploit or harm minors; to generate or spread verifiably false information meant to harm others; to generate or spread personal information that could be used to harm an individual; to defame, disparage or harass others; for fully automated decisions that adversely affect an individual's legal rights or create binding obligations; to discriminate against or harm people based on social behavior or personal characteristics; to exploit the vulnerabilities of a specific group of people based on age or social, physical or mental characteristics in a way that causes harm; to discriminate based on legally protected characteristics; to provide medical advice or interpret medical results; or to generate or spread information for use in the administration of justice, law enforcement, immigration or asylum processes.",
        ],
      },
      {
        title: "5. Content and credits",
        paragraphs: [
          "The games, Nubbo's own stories and the Wonder answers were written for {app}. Classic tales are public-domain stories (such as the Brothers Grimm, Hans Christian Andersen, Aesop and folk tales from many countries) retold for young children, with new illustrations. Picture books from around the world are openly licensed under CC BY 4.0 and were adapted and translated for {app}; every book names its authors, illustrators and source. Mealtime films use public-domain and openly licensed photos, credited in the app. Lullabies and songs are traditional public-domain melodies arranged for the app and played on freely licensed sampled instruments (GeneralUser GS). Nature sounds are recordings released under the CC0 public-domain dedication. Full credits are in the app under Grown-ups › About & privacy › Story, photo and music credits.",
        ],
      },
      { title: "6. Contact", paragraphs: ["Questions about these terms: {email}."] },
    ],
  },
  support: {
    title: "Support",
    intro: "Something not working, or an idea to make {app} better for your family? We'd love to hear from you.",
    emailLabel: "Email us",
    emailHint: "If you are reporting a problem, please include your device model, iOS version and your child's age group.",
    topics: [
      { title: "Leave kid mode", text: "Tap the lock at the top of the child's home screen and use Face ID or your parent PIN. Children can't leave kid mode on their own, even after closing the app or restarting the device." },
      { title: "Forgot the parent PIN", text: "After several wrong tries the app waits before the next one. If Face ID is set up, you can use it instead and then set a new PIN in Grown-ups › Safety." },
      { title: "Keep my child inside the app", text: "Apps can't block the Home gesture on their own. Turn on Guided Access in the Settings app › Accessibility, then triple-click the side button inside {app}. Grown-ups › Safety shows the steps." },
      { title: "Add another child", text: "Open Grown-ups and add a child with their name and age. {app} picks games, stories and difficulty for each child's age." },
      { title: "Time limits and bedtime", text: "Set a daily limit and bedtime for each child under Grown-ups › the child › Rules. When time is up, Nubbo says goodbye kindly and the worlds stay closed until tomorrow or until you unlock them." },
      { title: "The natural voice", text: "Download it once in Grown-ups › Settings › Nubbo's voice. It then works offline. Until it is downloaded, {app} reads with the device's own voice." },
      { title: "Story Maker without Apple Intelligence", text: "On devices without Apple Intelligence, or in a language it doesn't support yet, the Story Maker builds stories from Nubbo's hand-written offline storybook." },
      { title: "Sounds keep playing", text: "Sleep sounds and lullabies keep playing when the screen locks. Set a sleep timer in the Sleep world so they fade out on their own." },
      { title: "Restore purchases", text: "In Grown-ups › {app} Pro, tap Restore Purchases while signed in to the Apple Account you bought Pro with." },
      { title: "Manage or cancel a subscription", text: "Open the Settings app › your name › Subscriptions. Deleting the app does not cancel a subscription. For refunds, contact Apple." },
    ],
  },
};
