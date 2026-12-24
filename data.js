// All my text and links live in this file.
// To change something on the website, edit it here.

const site = {
  name: "Ankita Shelke",
  line: "I build complete apps: Android, iOS, backend, admin panel and website.",

  // Put the PDF in this folder and write its file name here, like "resume.pdf".
  // While this is empty, the "Download resume" button stays hidden.
  resume: "Ankita-Shelke-Resume.pdf",

  // The menu. "id" must match the id of a section in index.html.
  menu: [
    { id: "services", label: "Services" },
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ],

  // The app cards. To add a new app, copy one { ... } block and change the text.
  // images: put screenshots in the "images" folder and write their paths here,
  //         like ["images/qurkle-1.png", "images/qurkle-2.png"].
  //         While it is empty, the card shows the first letter of the app.
  // links:  one button for each link. Leave it empty for no buttons.
  // status: optional, a short note like "Coming soon on Google Play".
  apps: [
    {
      name: "Qurkle",
      line: "AI-powered dating platform",
      built: "I led the Flutter app: onboarding, matching, chat, events, the Mira AI chatbot and Razorpay subscriptions.",
      tags: ["Flutter", "Dart", "BLoC", "OpenAI API", "Gemini API", "Firebase", "Razorpay"],
      images: ["images/qurkle-1.webp", "images/qurkle-2.webp"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.app.qurkle" },
      ],
    },
    {
      name: "Torkk",
      line: "Ride-hailing platform",
      built: "I built both the rider and driver apps: live GPS tracking, a driver wallet with Razorpay, in-app calling and SOS.",
      tags: ["Flutter", "Dart", "Google Maps", "REST APIs", "Razorpay"],
      images: ["images/torkk-rider.webp", "images/torkk-driver.webp"],
      links: [
        { label: "Rider app on Google Play", url: "https://play.google.com/store/apps/details?id=com.torkk_cust.app" },
        { label: "Driver app on Google Play", url: "https://play.google.com/store/apps/details?id=com.blackoriginx.torkkdriver" },
      ],
    },
    {
      name: "Max",
      line: "Business suite for Tally users",
      built: "I built Flutter features and reusable widgets, and supported releases.",
      tags: ["Flutter", "Dart", "REST APIs"],
      images: ["images/max-1.webp", "images/max-2.webp"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.apex.apex" },
        { label: "App Store", url: "https://apps.apple.com/in/app/max-mobile-se-mis-tak/id1584102421" },
      ],
    },
    {
      name: "DateCrush",
      line: "Dating app with its own backend and admin panel",
      built: "I built everything: the Flutter app with swipe, matches and real-time chat, the Node.js backend, and the web admin panel.",
      tags: ["Flutter", "Dart", "Node.js", "Express", "MongoDB", "Firebase"],
      images: ["images/datecrush-1.webp", "images/datecrush-2.webp"],
      links: [],
      status: "Coming soon on Google Play",
    },
    {
      name: "DevVault",
      line: "AI-powered workspace for developers",
      built: "I built the app and its backend: secure sign-in, and notes, tasks, projects and resumes in one place.",
      tags: ["Flutter", "Node.js", "MongoDB", "Gemini API"],
      images: ["images/devvault-1.webp", "images/devvault-2.webp"],
      links: [],
    },
    {
      name: "Lendora",
      line: "Loan against securities app",
      built: "I built secure sign-in, the loan application steps, and the loan and account status screens.",
      tags: ["Flutter", "BLoC", "OAuth/JWT"],
      images: ["images/lendora-1.webp", "images/lendora-2.webp"],
      links: [],
    },
  ],

  // Apps I am still building. Text only, so no design is shown early.
  // When an app is live, delete it here and add it to "apps" above.
  // Make the list empty, like [], to hide this part.
  upcomingNote: "Planned for January 2027",
  upcoming: [
    { name: "SayWell", line: "English speaking practice: talk to a real person on an audio call, chat with an AI, or practise offline with sentences, conversations and podcast-style listening." },
    { name: "Introspeak", line: "A place to share your feelings, one-on-one with someone you don't know, or with an AI." },
    { name: "Gappoo", line: "A learning app for small children. Completely free, with no ads." },
    { name: "Rankbaaz", line: "Exam preparation for Class 10 students." },
  ],

  // The experience cards, newest job first.
  // website: the company website. While it is empty, the name is plain text.
  // points:  what shows when the card is open.
  jobs: [
    {
      company: "Qurkle Pvt. Ltd.",
      website: "https://www.qurkle.com/",
      role: "Senior Software Engineer (Flutter)",
      dates: "Feb 2024 – Oct 2026",
      points: [
        "Led Flutter development of the AI-powered dating platform.",
        "Owned 30+ production releases on Google Play and the App Store.",
        "Led code reviews, mentoring and architecture decisions.",
      ],
    },
    {
      company: "Acceron Pvt. Ltd.",
      website: "https://acceron.in/",
      role: "Mobile Application Developer (Flutter)",
      dates: "Aug 2022 – Jun 2023",
      points: [
        "Built cross-platform apps for Android and iOS, with a reusable UI component library.",
        "Set up CI/CD with Bitrise.",
        "Fixed stability issues using Crashlytics and profiling.",
      ],
    },
    {
      company: "Apex Actsoft Pvt. Ltd.",
      website: "https://apexactsoft.com/",
      role: "Software Developer (Flutter)",
      dates: "Sep 2021 – Jun 2022",
      points: [
        "Built features and reusable widgets for the Max business suite.",
        "Fixed production bugs and supported releases on both stores.",
      ],
    },
  ],

  // Shown under the jobs. Make this list empty, like [], to hide it.
  education: [
    { degree: "MSc, Information Technology", place: "Mumbai University" },
    { degree: "BSc, Information Technology", place: "K.M. Agrawal College, Kalyan, Mumbai University" },
  ],

  // The skill groups. icon can be: phone, server, spark or rocket.
  skills: [
    { group: "Mobile", icon: "phone", items: ["Flutter", "Dart", "BLoC", "Provider"] },
    { group: "Backend", icon: "server", items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Firebase"] },
    { group: "AI", icon: "spark", items: ["OpenAI API", "Gemini API"] },
    { group: "Release", icon: "rocket", items: ["Play Console", "App Store Connect", "CI/CD"] },
  ],

  // What I offer. Each one is a card in Services, and a choice in the contact form.
  // video: a short film without sound. image: its first picture, for people who do not want movement.
  servicesNote: "Pick what you need and tell me about it in the form.",
  services: [
    { name: "Figma to code", video: "videos/figma.mp4", image: "videos/figma.webp", line: "Give me your Figma design and I turn it into a working app or website." },
    { name: "Android app", video: "videos/android.mp4", image: "videos/android.webp", line: "A complete Android app, from the first screen to Google Play." },
    { name: "Android and iOS app", video: "videos/android-ios.mp4", image: "videos/android-ios.webp", line: "One app for both phones, released on Google Play and the App Store." },
    { name: "Website", video: "videos/website.mp4", image: "videos/website.webp", line: "A website for you or your business that works well on phones and laptops." },
    { name: "Store release", video: "videos/release.mp4", image: "videos/release.webp", line: "Your app is ready but not live? I handle signing, the store listing and the review." },
    { name: "Fix my app", video: "videos/fix.mp4", image: "videos/fix.webp", line: "Crashes, bugs, slow screens or a rejected update in an app you already have." },
  ],

  // Client reviews. Add only real reviews, with the client's permission.
  // While this list is empty, the whole section stays hidden.
  // Write each review like this:
  //   { text: "What the client said", name: "Client name", role: "Job title, Company" },
  reviews: [],

  // The contact section at the bottom.
  contact: {
    heading: "Have an app to build or ship?",
    email: "ankitashelke.9494@gmail.com",
    // Web3Forms sends the form messages to my email. This key is public, it is not a password.
    // Make it empty, like "", and the form opens the visitor's own email app instead.
    formKey: "63323713-6fbe-451f-ba36-7cf7db60712f",
    links: [
      { label: "LinkedIn", url: "https://linkedin.com/in/ankita-mhatre-256780203" },
      { label: "GitHub", url: "https://github.com/ankitamhatrehub" },
    ],
  },
};
