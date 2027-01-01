import type { Guide } from "./types";

export const iosGuides: Guide[] = [
  {
    slug: "ios-app-development-guide",
    tag: "Development",
    h1: "iOS App Development: Build for iPhone and iPad",
    title: "iOS App Development Guide | Build Apps for Apple Devices",
    description:
      "The complete guide to iOS app development: Swift, SwiftUI, Xcode, App Store submission, and what it takes to build apps for iPhone and iPad.",
    keywords: "ios app development, iphone app development, swiftui, ios developer, app store",
    intro:
      "iOS app development targets iPhone and iPad users, a demographic that tends to spend more on apps and in app purchases. This guide covers the iOS development ecosystem, tools, and process.",
    readMinutes: 11,
    updated: "January 2027",
    sections: [
      {
        id: "ecosystem",
        title: "The iOS development ecosystem",
        bullets: [
          "Swift: Apple's modern programming language, replacing Objective-C.",
          "SwiftUI: declarative UI framework for building interfaces.",
          "UIKit: older but still widely used UI framework.",
          "Xcode: Apple's official IDE, required for iOS development.",
          "Apple Developer Program: $99/year, required for App Store distribution.",
        ],
      },
      {
        id: "process",
        title: "The iOS development process",
        paragraphs: [
          "iOS development follows a similar process to Android: discovery, design, development, testing, and App Store submission. The main differences are the tools (Xcode vs Android Studio), language (Swift vs Kotlin), and distribution (App Store vs Play Store).",
          "iOS apps typically take 8 to 16 weeks for medium complexity, similar to Android. Cross platform frameworks like Flutter and React Native can build both platforms from one codebase.",
        ],
      },
      {
        id: "app-store",
        title: "App Store submission",
        bullets: [
          "Apple Developer Program enrollment and verification.",
          "App Store Connect setup for app metadata.",
          "App Review: Apple's review process, typically 24 to 48 hours.",
          "App Store Optimization (ASO): keywords, screenshots, description.",
          "In app purchase setup for monetization.",
        ],
      },
      {
        id: "ios-vs-android",
        title: "iOS vs Android development",
        paragraphs: [
          "iOS users tend to have higher spending power, making iOS attractive for monetized apps. However, Android has larger global market share. For most businesses, building for both platforms (via Flutter or React Native) is the best value.",
          "Native iOS offers maximum performance and platform integration; Flutter offers faster development for both platforms.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a Mac to develop iOS apps?",
        a: "Yes. Xcode only runs on macOS. You need a Mac for development and testing, though you can use cloud Mac services if needed.",
      },
      {
        q: "How much does the Apple Developer Program cost?",
        a: "$99 per year for the Apple Developer Program, required for App Store distribution.",
      },
      {
        q: "Is iOS development harder than Android?",
        a: "Not necessarily. Swift is modern and approachable; SwiftUI simplifies UI development. The main difference is the ecosystem and Apple's stricter review process.",
      },
      {
        q: "Can you build our iOS app?",
        a: "Yes. Our app development packages support iOS natively or via Flutter for cross platform. Message us on WhatsApp or Telegram for details.",
      },
    ],
    ctaTitle: "Want to build an iOS app?",
    ctaText:
      "We build iOS apps natively or cross platform. Our packages start at $1,500. Message us on WhatsApp or Telegram for a free consultation.",
    ctaMessage: "Hi, I read your iOS app development guide and want to build an iOS app.",
    related: [
      { href: "/guides/ios-app-cost-breakdown", label: "iOS cost" },
      { href: "/guides/app-development-guide", label: "App development" },
      { href: "/services/app-development", label: "App development" },
    ],
  },
  {
    slug: "ios-app-cost-breakdown",
    tag: "Development",
    h1: "iOS App Development Cost: What You Actually Pay For",
    title: "iOS App Cost Guide | Pricing Breakdown for Apple Apps",
    description:
      "What iOS app development costs: factors, price ranges, hidden costs, and how to budget realistically for your iPhone or iPad app.",
    keywords: "ios app development cost, iphone app cost, ios development pricing, app development budget",
    intro:
      "iOS app development costs are similar to Android but with some platform specific factors. This guide breaks down what you actually pay for when building an iOS app.",
    readMinutes: 10,
    updated: "January 2027",
    sections: [
      {
        id: "cost-factors",
        title: "What drives iOS app cost",
        bullets: [
          "Complexity: features, integrations, and user flows.",
          "Platform: iOS only vs cross platform (Flutter/React Native for both iOS and Android).",
          "Design: custom UI vs standard iOS components.",
          "Backend: server, database, APIs, third party services.",
          "Apple ecosystem: deeper integration with Apple services (iCloud, HealthKit, ARKit) costs more.",
        ],
      },
      {
        id: "price-ranges",
        title: "Realistic price ranges",
        bullets: [
          "Simple MVP: $5,000 to $15,000",
          "Medium app: $15,000 to $50,000",
          "Complex app: $50,000 to $150,000+",
          "Our App Development package: $1,500 for Android + iOS (cross platform)",
          "Custom Business App: from $8,000",
        ],
      },
      {
        id: "apple-specific",
        title: "Apple specific costs",
        bullets: [
          "Apple Developer Program: $99/year (required).",
          "Mac hardware: needed for development (if not already owned).",
          "App Review delays: Apple's review can take longer; budget time for rejections.",
          "In app purchase commission: 15 to 30 percent through App Store.",
        ],
      },
      {
        id: "save-money",
        title: "How to save money on iOS development",
        paragraphs: [
          "Use Flutter or React Native to build both iOS and Android from one codebase, saving 30 to 40 percent. Start with MVP scope. Choose standard iOS components over fully custom UI where possible.",
          "Our packages include iOS support via cross platform, giving you both platforms at Android only pricing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is iOS development more expensive than Android?",
        a: "Native iOS and Android cost roughly the same. Cross platform is cheaper because you build once for both. Apple Developer fee ($99/year) is an additional cost.",
      },
      {
        q: "Can I build iOS and Android for the price of one?",
        a: "Yes, with Flutter or React Native. Our App Development package ($1,500) includes both platforms.",
      },
      {
        q: "What is included in your app package?",
        a: "Android and iOS app, backend and API, responsive web version, and app store submission support. Delivered in about 45 business days.",
      },
      {
        q: "Can you give us a custom iOS quote?",
        a: "Yes. Message us on WhatsApp or Telegram with your requirements for a detailed quote.",
      },
    ],
    ctaTitle: "Want an honest iOS app quote?",
    ctaText:
      "Our App Development package starts at $1,500 and includes both iOS and Android. Message us on WhatsApp or Telegram for a free consultation.",
    ctaMessage: "Hi, I read your iOS app cost guide and want a quote for iOS development.",
    related: [
      { href: "/guides/ios-app-development-guide", label: "iOS development" },
      { href: "/guides/app-development-guide", label: "App development" },
      { href: "/services/app-development", label: "App development" },
    ],
  },
  {
    slug: "ios-app-store-submission",
    tag: "Development",
    h1: "iOS App Store Submission: Get Your App Approved",
    title: "iOS App Store Submission Guide | Apple Review Process",
    description:
      "How to submit your iOS app to the App Store: developer account, app review guidelines, metadata, and common rejection reasons.",
    keywords: "ios app store submission, app store review, apple app review, publish ios app",
    intro:
      "Apple's App Store review process is stricter than Google Play's. Understanding the guidelines and preparing properly prevents rejections and delays. This guide covers the complete submission process.",
    readMinutes: 10,
    updated: "January 2027",
    sections: [
      {
        id: "developer-account",
        title: "Apple Developer Program setup",
        bullets: [
          "Enroll in Apple Developer Program ($99/year).",
          "Complete identity verification (can take days).",
          "Set up App Store Connect for app management.",
          "Configure banking and tax information for monetization.",
        ],
      },
      {
        id: "app-review",
        title: "Understanding App Review",
        paragraphs: [
          "Apple reviews every app before it goes live. Review typically takes 24 to 48 hours but can be longer. Common rejection reasons: crashes on launch, incomplete functionality, misleading metadata, guideline violations, and missing privacy policy.",
          "Read Apple's App Review Guidelines thoroughly before submission. They are strict about privacy, content, and functionality.",
        ],
      },
      {
        id: "metadata-optimization",
        title: "Optimizing your app metadata",
        bullets: [
          "App name: brand name plus primary keyword.",
          "Subtitle: 30 characters, benefit focused.",
          "Description: detailed features, keywords naturally included.",
          "Keywords field: 100 characters, comma separated, no spaces.",
          "Screenshots: required sizes for all device types (iPhone, iPad).",
          "App preview video: optional but can boost conversion.",
        ],
      },
      {
        id: "common-rejections",
        title: "Common rejection reasons",
        bullets: [
          "Crashes or bugs on launch.",
          "Incomplete functionality (placeholder content, broken links).",
          "Misleading metadata or screenshots.",
          "Privacy policy missing or inadequate.",
          "Guideline violations (spam, low quality, IP infringement).",
          "Missing required device capabilities.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does App Store review take?",
        a: "Typically 24 to 48 hours, but can be longer for complex apps or first submissions. Plan for up to a week.",
      },
      {
        q: "What is the most common rejection reason?",
        a: "Crashes on launch and incomplete functionality. Test thoroughly on real devices before submitting.",
      },
      {
        q: "Can I appeal a rejection?",
        a: "Yes. You can appeal through App Store Connect with additional information or fixes. Most rejections are resolved with clarification.",
      },
      {
        q: "Can you handle our App Store submission?",
        a: "Yes. App store submission support is included in our app packages. Message us on WhatsApp or Telegram for details.",
      },
    ],
    ctaTitle: "Want help getting your app on the App Store?",
    ctaText:
      "App Store submission support is included in our app packages. Message us on WhatsApp or Telegram for details.",
    ctaMessage: "Hi, I read your iOS app store submission guide and want help launching our app.",
    related: [
      { href: "/guides/ios-app-development-guide", label: "iOS development" },
      { href: "/guides/android-app-submission-guide", label: "Android submission" },
      { href: "/services/app-store-launch-support", label: "Launch support" },
    ],
  },
  {
    slug: "ios-vs-android-development",
    tag: "Development",
    h1: "iOS vs Android Development: Which Platform First?",
    title: "iOS vs Android Development Guide | Choose Your Platform",
    description:
      "iOS vs Android development compared: market share, user demographics, development cost, and how to decide which platform to build for first.",
    keywords: "ios vs android development, which platform first, ios android comparison, mobile platform choice",
    intro:
      "Should you build for iOS, Android, or both? The answer depends on your audience, budget, and goals. This guide helps you decide.",
    readMinutes: 9,
    updated: "January 2027",
    sections: [
      {
        id: "market-share",
        title: "Market share and demographics",
        bullets: [
          "Android: ~70% global market share, dominant in emerging markets.",
          "iOS: ~30% share, dominant in US, Europe, and wealthy markets.",
          "iOS users: higher income, more app spending, younger demographics.",
          "Android users: wider variety, more price sensitive, larger global reach.",
        ],
      },
      {
        id: "development-cost",
        title: "Development cost comparison",
        bullets: [
          "Native iOS only: similar cost to native Android.",
          "Native both platforms: roughly double the cost of one.",
          "Cross platform (Flutter/React Native): 30 to 40 percent cheaper than two native apps.",
          "Our packages: include both platforms at Android only pricing.",
        ],
      },
      {
        id: "when-ios-first",
        title: "When to build iOS first",
        paragraphs: [
          "Choose iOS first if your target audience is in wealthy markets (US, Europe), you are building a premium or subscription app, or your competitors are primarily on iOS. iOS users tend to spend more on apps.",
        ],
      },
      {
        id: "when-android-first",
        title: "When to build Android first",
        paragraphs: [
          "Choose Android first if you need maximum reach, target emerging markets, have budget constraints, or want to validate your concept before investing in iOS. Android has less strict review processes.",
        ],
      },
      {
        id: "both-platforms",
        title: "When to build both",
        paragraphs: [
          "Build both if you have the budget and want maximum reach. Use Flutter or React Native to reduce cost by 30 to 40 percent compared to two native apps. Our packages include both platforms.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which platform has more users?",
        a: "Android has ~70% global market share. iOS has ~30% but dominates in wealthy markets like US and Europe.",
      },
      {
        q: "Which platform is more profitable?",
        a: "iOS users tend to spend more on apps and in app purchases, making iOS more profitable per user despite smaller market share.",
      },
      {
        q: "Should I build for both platforms?",
        a: "If budget allows, yes. Cross platform frameworks make it affordable. If budget is tight, start with the platform where your audience is concentrated.",
      },
      {
        q: "Can you help us choose a platform?",
        a: "Yes. We help you decide based on your audience, budget, and goals. Message us on WhatsApp or Telegram for a free consultation.",
      },
    ],
    ctaTitle: "Want help choosing the right platform?",
    ctaText:
      "We help you choose the right platform for your app. Our packages include both iOS and Android. Message us on WhatsApp or Telegram for a free consultation.",
    ctaMessage: "Hi, I read your iOS vs Android guide and want help choosing a platform.",
    related: [
      { href: "/guides/ios-app-development-guide", label: "iOS development" },
      { href: "/guides/android-app-development-process", label: "Android development" },
      { href: "/services/app-development", label: "App development" },
    ],
  },
  {
    slug: "ios-app-testing-guide",
    tag: "Development",
    h1: "iOS App Testing: Ensure Quality Before Launch",
    title: "iOS App Testing Guide | QA & App Store Approval",
    description:
      "How to test iOS apps before launch: testing types, device coverage, TestFlight beta testing, and preparing for App Store review.",
    keywords: "ios app testing, iphone app testing, ios qa, testflight testing, app store testing",
    intro:
      "iOS app testing ensures your app works across devices, iOS versions, and use cases before Apple review. This guide covers the testing process specific to iOS.",
    readMinutes: 9,
    updated: "January 2027",
    sections: [
      {
        id: "testing-types",
        title: "Types of iOS testing",
        bullets: [
          "Functional testing: does every feature work as designed?",
          "Compatibility testing: iPhone and iPad, different screen sizes, iOS versions.",
          "Performance testing: launch time, memory, battery, network handling.",
          "Security testing: data protection, authentication, API security.",
          "Usability testing: can real users complete tasks easily?",
        ],
      },
      {
        id: "device-testing",
        title: "Device and OS coverage",
        paragraphs: [
          "Test on real devices, not just simulators. Cover your minimum supported iOS version, most common devices (iPhone SE to Pro Max, iPad), and edge cases like older devices with less RAM.",
          "Simulators are useful for development but cannot reproduce real world battery, touch, and performance behavior.",
        ],
      },
      {
        id: "testflight",
        title: "TestFlight beta testing",
        bullets: [
          "Upload builds to TestFlight for external testing.",
          "Recruit 20 to 50 beta testers across different devices.",
          "Collect feedback on crashes, bugs, and usability.",
          "Iterate based on feedback before App Store submission.",
          "TestFlight builds expire after 90 days; plan accordingly.",
        ],
      },
      {
        id: "pre-submission",
        title: "Pre submission checklist",
        bullets: [
          "Test on latest iOS version and minimum supported version.",
          "Verify all features work on iPhone and iPad if applicable.",
          "Check privacy policy URL is accessible.",
          "Complete App Store metadata accurately.",
          "Ensure no crashes on launch or critical flows.",
          "Test in app purchases and subscriptions if applicable.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to test on every iPhone model?",
        a: "No. Test on representative devices: oldest supported iPhone, newest iPhone, iPad if applicable, and different screen sizes.",
      },
      {
        q: "How long should beta testing last?",
        a: "At least 2 weeks with 20 to 50 testers. This catches most issues before App Store review.",
      },
      {
        q: "What is TestFlight?",
        a: "Apple's beta testing platform. You upload builds to TestFlight, invite testers, and collect feedback before App Store submission.",
      },
      {
        q: "Can you test our iOS app?",
        a: "Yes. QA and testing are part of our app development process. Message us on WhatsApp or Telegram for details.",
      },
    ],
    ctaTitle: "Want professional iOS app testing?",
    ctaText:
      "QA and testing are part of our app development process. Message us on WhatsApp or Telegram for details.",
    ctaMessage: "Hi, I read your iOS app testing guide and want help testing our app.",
    related: [
      { href: "/guides/ios-app-development-guide", label: "iOS development" },
      { href: "/guides/android-app-testing-guide", label: "Android testing" },
      { href: "/services/app-store-launch-support", label: "Launch support" },
    ],
  },
];
