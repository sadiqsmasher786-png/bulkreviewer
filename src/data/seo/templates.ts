import type { TemplatePageEntry } from "./types";

export const TEMPLATE_PAGES: TemplatePageEntry[] = [
  {
    slug: "google-review-request-whatsapp-template",
    title: "Google Review Request WhatsApp Template (Copy and Paste)",
    description: "A ready to use WhatsApp message template for asking customers for Google reviews. Copy, paste, and personalize it for your business in minutes.",
    h1: "Google Review Request WhatsApp Template",
    intro: "This template helps you ask happy customers for a Google review without sounding pushy. Copy it, swap in your details, and send it after a purchase or appointment. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing [Business]! If you have a moment, we would really appreciate a quick Google review. It helps other customers find us. Here is the link: [Review Link]. Thank you! Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "When to send it",
        body: "Send the message within 24 to 48 hours of a positive interaction: after a purchase, appointment, or completed job. Avoid sending it right after a complaint or refund. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "After a successful purchase or booking",
          "After a positive support interaction",
          "After a completed project or service",
        ],
      },
      {
        heading: "Tips for higher response rates",
        body: "Personalize the first name, keep the message under 3 lines, and include the direct review link so customers can tap and leave a review in one step. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
    ],
    faqs: [
      { q: "Is it okay to ask for reviews on WhatsApp?", a: "Yes. Asking real customers for honest reviews is allowed. Never offer incentives or pressure people for positive reviews. It is a simple, honest approach that keeps customers comfortable." },
      { q: "When is the best time to send a review request?", a: "Within 24 to 48 hours of a positive experience works best. Customers remember the interaction clearly and are more willing to help. This works for most small businesses and is easy to personalize." },
      { q: "Should I offer a discount for reviews?", a: "No. Google prohibits incentivized reviews. Keep the request honest and voluntary. You can adjust the wording to match your brand and audience. Keeping it voluntary and pressure free protects your reputation." },
      { q: "How many times should I ask?", a: "Once per customer per month is enough. Asking too often feels spammy and can hurt your brand. Customers respond better when the ask feels personal and low effort." },
    ],
    whatsappMessage: "Hi BulkReviewer, I want help setting up review request templates for my business.",
  },
  {
    slug: "google-review-request-sms-template",
    title: "Google Review Request SMS Template (Copy and Paste)",
    description: "A short SMS template for requesting Google reviews from customers. Copy it, add your business name and review link, and send it after a sale.",
    h1: "Google Review Request SMS Template",
    intro: "SMS review requests work because customers read them fast. This template is short enough for one message and includes the direct review link customers need. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thanks for shopping with [Business]! Would you leave us a quick Google review? It takes 30 seconds: [Review Link]. We really appreciate it! A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
      {
        heading: "A slightly shorter version",
        body: "Thanks for visiting [Business], [Name]! Leave us a Google review here: [Review Link]. It means a lot to our team. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Keep it under 160 characters when possible",
          "Always include the review link",
          "Send only to customers who opted in",
        ],
      },
      {
        heading: "Compliance tips",
        body: "Only text customers who gave consent. Include your business name in every message, and honor STOP requests right away. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "Is SMS review requests allowed?", a: "Yes, if customers opted in to receive texts. Follow TCPA rules and always include your business name and an opt out option. Consistency matters more than fancy wording when asking for reviews." },
      { q: "How long should an SMS review request be?", a: "Keep it under 160 characters so it fits in one message. Short messages get read and answered more often. A clear link and a short message get more responses every time." },
      { q: "Can I send the same SMS to every customer?", a: "You can use one template, but add the customer's first name when possible. Personal messages get better responses. It is fine to adapt the template to fit your business style." },
      { q: "What link should I include?", a: "Use your direct Google review link, not your business profile homepage. Fewer clicks means more reviews. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an SMS template for asking customers for Google reviews.",
  },
  {
    slug: "google-review-request-email-template",
    title: "Google Review Request Email Template (Copy and Paste)",
    description: "A ready to use email template for requesting Google reviews. Copy the subject line and body, then personalize it for your customers.",
    h1: "Google Review Request Email Template",
    intro: "Email gives you room to explain why reviews matter. This template is polite, short, and built to get clicks on your Google review link. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "Subject line options",
        body: "Subject: Quick favor, [Name]?\nSubject: How was your experience with [Business]?\nSubject: Your review helps us a lot Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "The email body",
        body: "Hi [Name],\n\nThank you for choosing [Business]. We hope you enjoyed [Product or Service].\n\nIf you have a minute, we would love a quick Google review. It helps other customers find us and means a lot to our small team.\n\nLeave a review here: [Review Link]\n\nThank you for your support,\n[Your Name]\n[Business Name] Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "Tips for better results",
        body: "Send from a real person name, not no reply. Mention something specific about their visit or order, and put the button or link near the top of the email. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Use a button with clear text like Leave a Google review",
          "Mention one detail from their order or visit",
          "Send within 2 days of the purchase",
        ],
      },
    ],
    faqs: [
      { q: "What subject line gets the most opens?", a: "Short, personal subjects work best. Asking how the experience was or offering a quick favor gets more opens than generic requests. Personalizing the first name makes a big difference in replies." },
      { q: "Should I include images in the email?", a: "A small Google logo or a screenshot of stars helps people recognize the ask. Keep the email light and fast to load. Do not overthink the wording, just be genuine and brief." },
      { q: "Can I automate this email?", a: "Yes. Connect it to your order or booking system so it sends automatically 1 to 2 days after a purchase or visit. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if the customer leaves a bad review?", a: "Respond politely and try to fix the issue offline. Honest negative reviews are allowed and can build trust if handled well. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I want an email template for requesting Google reviews from customers.",
  },
  {
    slug: "google-review-request-in-person-script",
    title: "In Person Google Review Request Script (Copy and Paste)",
    description: "A simple in person script for asking customers for Google reviews at checkout, at the counter, or after a job is done.",
    h1: "In Person Google Review Request Script",
    intro: "Asking in person works best right after a positive moment. This script keeps the ask short, natural, and easy for the customer to say yes to. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The script",
        body: "Thanks so much for choosing [Business] today, [Name]. If you enjoyed your experience, would you mind leaving us a quick Google review? It really helps small businesses like ours. I can text you the link right now if you like. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "At checkout or counter",
        body: "Use this shorter version when lines are moving: \"Thanks for coming in! If you have a second, a Google review really helps us out. I can send you the link by text.\" If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Ask after payment, not before",
          "Offer to text the link on the spot",
          "Smile and keep it casual",
        ],
      },
      {
        heading: "If they say no",
        body: "Reply with \"No problem at all, thanks anyway!\" and move on. Pushing makes people uncomfortable and can backfire on your reputation. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "Is it okay to ask for reviews in person?", a: "Yes. A polite ask after a positive interaction is normal and allowed. Never offer gifts or discounts for positive reviews. A polite tone protects your brand and encourages honest feedback." },
      { q: "When is the best moment to ask?", a: "Right after the customer pays or receives the product, when satisfaction is highest. Avoid asking during complaints. Timing and a direct link matter more than perfect wording." },
      { q: "What if the customer seems in a hurry?", a: "Keep it to one sentence and offer to text the link later. Respect their time and you will get better results. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Should staff ask every customer?", a: "Ask customers who seem happy or who mention liking the service. Rotate the ask so it does not feel scripted. Keep it brief, friendly, and free of pressure or incentives." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a script for asking customers for Google reviews in person.",
  },
  {
    slug: "google-review-request-qr-card-text",
    title: "Google Review QR Card Text (Copy and Paste)",
    description: "Copy ready text for a QR code card that sends customers straight to your Google review page. Includes headline, subtext, and call to action.",
    h1: "Google Review QR Card Text",
    intro: "A QR card makes leaving a review one scan away. Use this copy on table tents, counter cards, or packaging to point customers to your Google review link. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "Card copy",
        body: "Headline: Enjoyed your visit?\nBody: Scan the code to leave us a quick Google review. It takes 30 seconds and helps other customers find us.\nButton text: Leave a Review Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
      {
        heading: "Shorter version",
        body: "Liked your experience? Scan to leave a Google review. It really helps us out! Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Use a real QR code linked to your review page",
          "Test the code on multiple phones first",
          "Print on sturdy card stock",
        ],
      },
      {
        heading: "Where to place it",
        body: "Put the card where customers finish their visit: the counter, table, receipt folder, or packaging. The closer to the exit, the more scans you get. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "Where should I put the QR card?", a: "At the point of exit or payment: counter, table, bag, or receipt. Customers scan most when the card is easy to reach. It is okay to test a few versions and keep what works best." },
      { q: "Can I use a QR code for Google reviews?", a: "Yes. Google provides a shareable review link you can turn into a QR code with any free generator. Simple requests get answered, complicated ones get ignored." },
      { q: "What size should the QR code be?", a: "At least 1.5 inches square so phones can scan it easily. Test it from arm's length before printing. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should the card mention incentives?", a: "No. Never offer rewards for reviews on the card or anywhere else. Keep the ask honest and voluntary. This works for most small businesses and is easy to personalize." },
    ],
    whatsappMessage: "Hi BulkReviewer, I want text for a QR code card that links to our Google review page.",
  },
  {
    slug: "google-review-request-table-tent-text",
    title: "Google Review Table Tent Text (Copy and Paste)",
    description: "Ready to print text for a table tent that asks restaurant and cafe customers for Google reviews. Includes headline, body, and QR prompt.",
    h1: "Google Review Table Tent Text",
    intro: "Table tents work great for restaurants, cafes, and salons. Diners scan while waiting for the bill or dessert, so keep the copy short and friendly. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "Table tent copy",
        body: "Enjoying your meal? We would love to hear about it!\nScan the QR code to leave a quick Google review.\nIt takes 30 seconds and means the world to our team. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "Compact version",
        body: "Loved your visit? Scan to leave a Google review. Thank you for supporting [Business]! Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Place on every table or at the bar",
          "Use your brand colors and logo",
          "Point the QR code at the review page",
        ],
      },
      {
        heading: "Tips for restaurants",
        body: "Servers can mention the tent when dropping the bill. A personal mention plus a scan almost always beats a silent card on the table. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "Do table tents actually get reviews?", a: "Yes, especially when staff mention them. Diners have idle time while waiting for the bill, which is the perfect moment to scan. You can adjust the wording to match your brand and audience." },
      { q: "How many tables should have a tent?", a: "Every table or at least every two tables. You cannot predict which guests are happy enough to review. Keeping it voluntary and pressure free protects your reputation." },
      { q: "Can I add a discount code to the tent?", a: "Do not offer incentives for reviews. Google prohibits it and it can get reviews removed. Customers respond better when the ask feels personal and low effort." },
      { q: "What QR code should I use?", a: "Link directly to your Google review page, not your website or menu. Fewer steps means more completed reviews. Consistency matters more than fancy wording when asking for reviews." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need table tent text for collecting Google reviews at my restaurant.",
  },
  {
    slug: "google-review-request-receipt-message",
    title: "Google Review Receipt Message Template (Copy and Paste)",
    description: "A short message to print on receipts or send after checkout that asks customers for a Google review. Copy and paste ready.",
    h1: "Google Review Receipt Message Template",
    intro: "Receipts reach every customer who buys from you. A short line at the bottom can turn a normal receipt into a review magnet. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "Receipt footer text",
        body: "Thanks for your visit! Enjoyed your experience? Leave us a quick Google review: [Review Link]. We appreciate your support! Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
      {
        heading: "With QR code version",
        body: "Loved your visit? Scan the code or visit [Review Link] to leave a Google review. Thank you for choosing [Business]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
        bullets: [
          "Print on the bottom third of the receipt",
          "Use short lines that wrap cleanly",
          "Pair the text with a small QR code",
        ],
      },
      {
        heading: "When to use it",
        body: "Best for retail stores, cafes, salons, and auto shops where every transaction ends with a receipt. It works even when staff are busy. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
    ],
    faqs: [
      { q: "Will people actually read receipt text?", a: "Yes, especially if it is short and placed at the bottom where customers look while folding the receipt. A QR code helps a lot. A clear link and a short message get more responses every time." },
      { q: "How much space do I need?", a: "Two to three lines at the bottom of the receipt is enough. Keep the font readable, not tiny. It is fine to adapt the template to fit your business style." },
      { q: "Should I include the link or just a QR code?", a: "Both is best. The QR code works on phones, and the text link works for anyone who prefers typing it in. Honest, voluntary requests are always the safest approach." },
      { q: "Can I change the message by day or promotion?", a: "Yes. Most POS systems let you edit the footer text. Swap in holiday or promo messages anytime. Short, friendly messages get read more often than long ones." },
    ],
    whatsappMessage: "Hi BulkReviewer, I want a message for my receipts that asks customers for Google reviews.",
  },
  {
    slug: "google-review-request-follow-up-reminder",
    title: "Google Review Follow Up Reminder Template (Copy and Paste)",
    description: "A polite follow up template for customers who did not respond to your first review request. Copy, paste, and send it a few days later.",
    h1: "Google Review Follow Up Reminder Template",
    intro: "Most customers forget the first request. A gentle follow up a few days later recovers many reviews without being annoying. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The follow up template",
        body: "Hi [Name], just a quick reminder from [Business]. If you have a moment, we would still love a Google review from your visit on [Date]. Here is the link: [Review Link]. No pressure at all, and thank you either way! Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "Timing and tone",
        body: "Send the reminder 3 to 5 days after the first request. Keep the tone light and make it clear there is no pressure to respond. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Wait at least 3 days before following up",
          "Mention the original visit or order date",
          "End with a no pressure line",
        ],
      },
      {
        heading: "When to stop",
        body: "If the customer does not respond to the follow up, stop. Two requests maximum per customer per interaction. More than that feels like spam. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "How long should I wait before following up?", a: "Wait 3 to 5 days after the first request. This gives customers time to see the message and still remember the visit. Personalizing the first name makes a big difference in replies." },
      { q: "Is a second reminder pushy?", a: "Not if it is polite and brief. Acknowledge that they may have missed the first message and remove all pressure. Do not overthink the wording, just be genuine and brief." },
      { q: "How many follow ups are too many?", a: "Two requests per interaction is the limit. After that, move on and focus on your next happy customer. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Should I use a different channel?", a: "If the first request was email, try WhatsApp or SMS for the follow up. A different channel often gets noticed. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a polite follow up message for customers who did not leave a Google review.",
  },
  {
    slug: "google-review-request-second-reminder",
    title: "Second Google Review Reminder Template (Copy and Paste)",
    description: "A last friendly reminder template for asking customers for Google reviews one final time. Short, human, and easy to copy.",
    h1: "Second Google Review Reminder Template",
    intro: "A second reminder works when the first one got buried. This template is warm, brief, and gives customers an easy final chance to help. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], one last note from [Business]. We asked for a Google review a while back and wanted to give you one last chance. If you enjoyed your experience, here is the link: [Review Link]. Thanks either way! Personalize the first line with the customer name or order details when possible.",
      },
      {
        heading: "Make it feel human",
        body: "Add a small personal touch like referencing the staff member or the specific service. Customers respond to messages that feel written for them. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
        bullets: [
          "Reference the date or product from their visit",
          "Keep it under 3 lines",
          "Use a friendly sign off with your name",
        ],
      },
      {
        heading: "After this message",
        body: "This is the last reminder. After sending it, stop asking this customer about reviews. Respect builds trust and keeps your brand loved. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
    ],
    faqs: [
      { q: "How many reminders should I send?", a: "Two is the sweet spot: the first request and one reminder. A third message starts to feel pushy and can hurt your brand. A polite tone protects your brand and encourages honest feedback." },
      { q: "When should the second reminder go out?", a: "Send it 5 to 7 days after the first request. By then the customer has had time to act and will not feel rushed. Timing and a direct link matter more than perfect wording." },
      { q: "Should the second reminder be shorter?", a: "Yes. Keep it to two or three sentences. Long second messages get ignored, short ones get answered. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "What if they still do not review?", a: "Thank them anyway and move on. You will have plenty more customers, and pestering old ones is not worth it. Keep it brief, friendly, and free of pressure or incentives." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a final reminder template for Google review requests.",
  },
  {
    slug: "google-review-request-restaurant-template",
    title: "Google Review Request Template for Restaurants (Copy and Paste)",
    description: "A Google review request template built for restaurants, cafes, and bars. Copy it for WhatsApp, SMS, or email and personalize it fast.",
    h1: "Google Review Request Template for Restaurants",
    intro: "Restaurants get reviews best right after a great meal. This template works for WhatsApp, SMS, or email and mentions the visit naturally. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for dining at [Restaurant] on [Date]! We hope you loved your meal. If you have a moment, we would appreciate a quick Google review: [Review Link]. It really helps us! Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
      {
        heading: "For takeout and delivery",
        body: "Thanks for your order from [Restaurant], [Name]! Enjoying your food? A quick Google review helps us keep doing what we love: [Review Link]. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
        bullets: [
          "Send after the meal, not before it arrives",
          "Mention the dish or order if you can",
          "Keep it under 3 lines for SMS",
        ],
      },
      {
        heading: "For regulars",
        body: "We noticed you have visited [Restaurant] a few times, [Name]. Thanks for being part of our family! If you have a minute, a Google review would mean a lot: [Review Link]. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
    ],
    faqs: [
      { q: "When should a restaurant send review requests?", a: "Send 1 to 2 hours after the meal ends or right after delivery. That is when the food memory is fresh and customers are happiest." },
      { q: "Is it okay to ask for reviews on the receipt?", a: "Yes. Add a short line or QR code on the receipt bottom. It reaches every guest even when staff are too busy to ask. It is okay to test a few versions and keep what works best." },
      { q: "How do I handle negative reviews?", a: "Respond publicly and politely, then try to fix the issue offline. A good response can win back unhappy guests. Simple requests get answered, complicated ones get ignored." },
      { q: "Should I ask every table?", a: "Ask tables that seem happy or that leave good tips. Rotate the ask so staff do not sound robotic. It is a simple, honest approach that keeps customers comfortable." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my restaurant.",
  },
  {
    slug: "google-review-request-salon-template",
    title: "Google Review Request Template for Salons (Copy and Paste)",
    description: "A ready to use Google review request template for hair salons, barbershops, nail salons, and spas. Copy, paste, and personalize it.",
    h1: "Google Review Request Template for Salons",
    intro: "Salon clients leave reviews when they love their look. This template works for WhatsApp or email and feels personal, not corporate. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thanks for visiting [Salon] today! We hope you love your new [Service]. If you have a moment, we would really appreciate a Google review: [Review Link]. It helps other clients find us. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
      {
        heading: "After the appointment",
        body: "Send the message the same day or the next morning while the client is still excited about their look. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Mention the service they received",
          "Send within 24 hours of the appointment",
          "Use WhatsApp for faster replies",
        ],
      },
      {
        heading: "For regular clients",
        body: "Thanks for trusting [Salon] with your hair again, [Name]! If you have a minute, a Google review helps us grow: [Review Link]. We appreciate you! Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
    ],
    faqs: [
      { q: "When should a salon send review requests?", a: "Same day or next morning after the appointment. Clients are happiest when they first see their new look. This works for most small businesses and is easy to personalize." },
      { q: "WhatsApp or email for salon reviews?", a: "WhatsApp usually gets faster replies because clients check it constantly. Use email if you collected it at booking. You can adjust the wording to match your brand and audience." },
      { q: "Should I ask the stylist to send it?", a: "Yes. A message from the actual stylist feels more personal and gets better response rates than a generic business message. Keeping it voluntary and pressure free protects your reputation." },
      { q: "What about unhappy clients?", a: "Do not send review requests right after complaints. Fix the issue first, then ask later if the problem is solved. Customers respond better when the ask feels personal and low effort." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my salon or barbershop.",
  },
  {
    slug: "google-review-request-clinic-template",
    title: "Google Review Request Template for Clinics (Copy and Paste)",
    description: "A respectful Google review request template for clinics, dental offices, physio practices, and medical businesses. Copy and personalize it.",
    h1: "Google Review Request Template for Clinics",
    intro: "Healthcare reviews need a careful tone. This template is warm, professional, and respectful of patient privacy while still asking for feedback. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for visiting [Clinic] on [Date]. We hope your experience was positive. If you are comfortable sharing, we would appreciate a Google review: [Review Link]. Your feedback helps us improve. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "Keep it compliant",
        body: "Never ask patients to reveal health details in reviews or messages. Keep the ask general and let them decide what to share. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Do not mention diagnoses or treatments",
          "Send after a positive check in",
          "Respect patients who prefer not to review",
        ],
      },
      {
        heading: "For follow up visits",
        body: "Thanks for coming back to [Clinic], [Name]! We value your trust. If you have a moment, a Google review helps other patients find us: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "Is it okay to ask patients for Google reviews?", a: "Yes, as long as you keep it voluntary and never pressure patients or offer incentives. Many clinics ask after positive visits. Consistency matters more than fancy wording when asking for reviews." },
      { q: "How do I handle privacy concerns?", a: "Never mention medical details in the request. Keep it general: thank them for visiting and ask for honest feedback. A clear link and a short message get more responses every time." },
      { q: "When should a clinic send the request?", a: "A few days after a positive visit or check up. Avoid sending right after bad news or complicated procedures. It is fine to adapt the template to fit your business style." },
      { q: "What if a patient leaves a bad review?", a: "Respond calmly and professionally without confirming they are a patient or sharing any details. Offer to continue the conversation privately. Honest, voluntary requests are always the safest approach." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my clinic that respects patient privacy.",
  },
  {
    slug: "google-review-request-hotel-template",
    title: "Google Review Request Template for Hotels (Copy and Paste)",
    description: "A Google review request template for hotels, B&Bs, and guesthouses. Copy it for email or WhatsApp and send it after checkout.",
    h1: "Google Review Request Template for Hotels",
    intro: "Hotel guests review best right after checkout while the stay is fresh. This template works for email or WhatsApp and feels warm and personal. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for staying at [Hotel] from [Check in] to [Check out]. We hope you enjoyed your stay! If you have a moment, we would love a Google review: [Review Link]. Safe travels! Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "For special requests",
        body: "We noticed you asked about [Special Request] during your stay, [Name]. Thanks for choosing [Hotel]! A quick Google review would mean a lot: [Review Link]. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send the day after checkout",
          "Mention their room type or dates",
          "Keep it warm and brief",
        ],
      },
      {
        heading: "For repeat guests",
        body: "Welcome back to [Hotel], [Name]! Thanks for staying with us again. If you have a minute, a Google review helps other travelers find us: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should a hotel send review requests?", a: "The day after checkout or the morning they leave. Guests remember the stay clearly and are more willing to review. Short, friendly messages get read more often than long ones." },
      { q: "Email or WhatsApp for hotels?", a: "Email works well because guests check it after travel. WhatsApp is faster if you collected their number at booking. Personalizing the first name makes a big difference in replies." },
      { q: "Should I send to every guest?", a: "Yes, but personalize with their dates or room type. Guests who feel remembered are more likely to respond. Do not overthink the wording, just be genuine and brief." },
      { q: "How do I handle bad reviews?", a: "Reply publicly and apologize, then invite the guest to contact you directly. A good response can win back unhappy travelers. This keeps the conversation positive and the ask easy to ignore if needed." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my hotel or guesthouse.",
  },
  {
    slug: "google-review-request-gym-template",
    title: "Google Review Request Template for Gyms (Copy and Paste)",
    description: "A Google review request template for gyms, studios, and fitness centers. Copy it for email, SMS, or WhatsApp and send it to happy members.",
    h1: "Google Review Request Template for Gyms",
    intro: "Gym members review when they hit a milestone or love their routine. This template works for email, SMS, or WhatsApp and feels motivating. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], congrats on [Milestone]! Thanks for being part of [Gym]. If you have a moment, we would love a Google review: [Review Link]. Your support helps us grow! Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After a trial or first month",
        body: "Thanks for trying [Gym], [Name]! We hope you are enjoying your workouts. If you have a minute, a Google review helps other people find us: [Review Link]. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after a positive milestone",
          "Mention the class or trainer if possible",
          "Keep it short for SMS",
        ],
      },
      {
        heading: "For members who renew",
        body: "Thanks for renewing your membership at [Gym], [Name]! We are glad you are staying with us. A quick Google review means a lot: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a gym send review requests?", a: "After a positive milestone like a first month, a renewal, or a fitness win. Avoid sending right after someone cancels. It gives customers a simple way to help without feeling pressured." },
      { q: "Should I ask members who never visit?", a: "No. Only ask members who are active and engaged. Inactive members rarely respond and may leave unfair reviews. A polite tone protects your brand and encourages honest feedback." },
      { q: "Email or SMS for gyms?", a: "Email works for longer messages, SMS gets faster replies. Many gyms use both depending on member preference. Timing and a direct link matter more than perfect wording." },
      { q: "What if a member leaves a bad review?", a: "Respond politely and offer to fix the issue. Many fitness complaints are about billing or equipment, which you can resolve. Customers appreciate businesses that ask respectfully and mean it." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my gym or fitness studio.",
  },
  {
    slug: "google-review-request-contractor-template",
    title: "Google Review Request Template for Contractors (Copy and Paste)",
    description: "A Google review request template for contractors, builders, plumbers, and home service pros. Copy it and send it after a job is finished.",
    h1: "Google Review Request Template for Contractors",
    intro: "Contractors get reviews best right after a finished job. This template works for email, SMS, or WhatsApp and mentions the project naturally. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing [Business] for your [Project Type]! We hope you are happy with the finished work. If you have a moment, we would appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After final payment",
        body: "Send the request after the job is complete and payment is done. Timing matters: customers review when the project is fresh in their mind. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send within a week of project completion",
          "Mention the specific project type",
          "Thank them for their trust",
        ],
      },
      {
        heading: "For happy clients",
        body: "We are so glad you loved the [Project]! Thanks for trusting [Business]. If you have a minute, a Google review really helps us: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should a contractor send review requests?", a: "Within a week of project completion. That is when clients are most satisfied and remember the quality of the work. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the customer confirms they are happy. Asking too early feels transactional. It is okay to test a few versions and keep what works best." },
      { q: "Email or SMS for contractors?", a: "SMS works well because clients check phones. Email is better for longer messages with photos of the finished work. Simple requests get answered, complicated ones get ignored." },
      { q: "What if the project had issues?", a: "Do not send a review request until issues are resolved. Fix problems first, then ask for feedback once the client is happy. It is a simple, honest approach that keeps customers comfortable." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my contracting or home service business.",
  },
  {
    slug: "google-review-request-real-estate-template",
    title: "Google Review Request Template for Real Estate Agents (Copy and Paste)",
    description: "A Google review request template for real estate agents. Copy it for email or text and send it after closing or after a successful showing.",
    h1: "Google Review Request Template for Real Estate Agents",
    intro: "Real estate reviews come from trust and results. This template works for buyers, sellers, and renters and feels personal, not salesy. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "After closing",
        body: "Hi [Name], congratulations on closing your new home! Thank you for trusting me with your [Buy or Sell] at [Address]. If you have a moment, I would love a Google review: [Review Link]. It means a lot! Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After a successful rental or sale",
        body: "Thanks for working with me on your [Rental or Sale], [Name]! If you have a minute, a Google review helps other clients find me: [Review Link]. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after keys are handed over",
          "Mention the property or neighborhood",
          "Keep it warm and brief",
        ],
      },
      {
        heading: "For referrals",
        body: "Thanks for referring [Friend Name] to me, [Name]! I really appreciate your trust. If you have a moment, a Google review helps me help more people: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a real estate agent send review requests?", a: "After closing day or after keys are handed over. That is the moment of highest satisfaction and trust. This works for most small businesses and is easy to personalize." },
      { q: "Can I ask renters for reviews?", a: "Yes. Happy renters are great reviewers. Ask after move in or after a smooth renewal. You can adjust the wording to match your brand and audience." },
      { q: "Should I offer anything for reviews?", a: "No. Never offer gifts, discounts, or favors for reviews. Keep it honest and voluntary. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
      { q: "What if a client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Consistency matters more than fancy wording when asking for reviews." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my real estate business.",
  },
  {
    slug: "google-review-request-school-template",
    title: "Google Review Request Template for Schools (Copy and Paste)",
    description: "A Google review request template for schools, tutoring centers, and education businesses. Copy it for parents, students, and staff.",
    h1: "Google Review Request Template for Schools",
    intro: "Schools get reviews from parents and students. This template is respectful, warm, and works for enrollment seasons or after positive events. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing [School] for your child. We hope they are enjoying their experience. If you have a moment, we would appreciate a Google review: [Review Link]. It helps other families find us. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "After enrollment or open day",
        body: "Thanks for visiting [School] on [Date], [Name]! We hope you enjoyed your tour. If you decide to enroll or have any questions, we are here to help. And if you have a moment, a Google review helps us: [Review Link]. Always proofread for typos and make sure the link works before sending.",
        bullets: [
          "Send after enrollment confirmations",
          "Send after open days or tours",
          "Keep it respectful and brief",
        ],
      },
      {
        heading: "For alumni or graduates",
        body: "Congratulations on graduating, [Name]! Thanks for being part of [School]. If you have a moment, a Google review from your experience would mean a lot: [Review Link]. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "Is it okay to ask parents for Google reviews?", a: "Yes, as long as you keep it voluntary and never pressure parents or offer incentives. Many schools ask after positive enrollment experiences. A clear link and a short message get more responses every time." },
      { q: "When should a school send review requests?", a: "After enrollment, after open days, or at graduation. Avoid sending during complaints or disciplinary issues. It is fine to adapt the template to fit your business style." },
      { q: "Should I ask students for reviews?", a: "Only if they are old enough and the platform allows it. Most schools ask parents or alumni instead. Honest, voluntary requests are always the safest approach." },
      { q: "What if a parent leaves a bad review?", a: "Respond calmly and professionally. Invite them to discuss concerns privately and show you take feedback seriously. Short, friendly messages get read more often than long ones." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my school or education business.",
  },
  {
    slug: "google-review-request-ecommerce-template",
    title: "Google Review Request Template for Ecommerce (Copy and Paste)",
    description: "A Google review request template for online stores. Copy it for email, SMS, or WhatsApp and send it after orders are delivered.",
    h1: "Google Review Request Template for Ecommerce",
    intro: "Ecommerce stores get reviews best after delivery. This template works for email, SMS, or WhatsApp and keeps the ask short and friendly. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], your order from [Store] was delivered on [Date]! We hope you love your [Product]. If you have a moment, we would appreciate a Google review: [Review Link]. Thank you! Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
      {
        heading: "After delivery confirmation",
        body: "Send the request a day or two after the delivery is confirmed. Customers review when they have used the product or received it safely. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Wait until delivery is confirmed",
          "Mention the product they bought",
          "Keep it under 3 lines for SMS",
        ],
      },
      {
        heading: "For repeat customers",
        body: "Thanks for shopping with [Store] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps other shoppers find us: [Review Link]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "When should an online store send review requests?", a: "1 to 2 days after delivery is confirmed. Customers need time to receive and use the product before reviewing. Personalizing the first name makes a big difference in replies." },
      { q: "Should I send to every customer?", a: "Yes, but personalize with the product name or order date. Generic messages get ignored more often. Do not overthink the wording, just be genuine and brief." },
      { q: "Email or SMS for ecommerce?", a: "Email works well for longer messages, SMS gets faster replies. Many stores use both depending on customer preference. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if the order had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my online store.",
  },
  {
    slug: "google-review-request-service-business-template",
    title: "Google Review Request Template for Service Businesses (Copy and Paste)",
    description: "A Google review request template for service businesses like cleaning, landscaping, repairs, and maintenance. Copy and send it after a job.",
    h1: "Google Review Request Template for Service Businesses",
    intro: "Service businesses get reviews best right after a completed job. This template works for email, SMS, or WhatsApp and feels personal. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing [Business] for your [Service Type]! We hope you are happy with the results. If you have a moment, we would appreciate a Google review: [Review Link]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "After the job is done",
        body: "Send the request within a day or two of completing the work. Customers review when the service is fresh in their mind. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send after the job is complete",
          "Mention the specific service",
          "Thank them for their trust",
        ],
      },
      {
        heading: "For regular clients",
        body: "Thanks for trusting [Business] with your [Service] again, [Name]! If you have a minute, a Google review helps us grow: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
    ],
    faqs: [
      { q: "When should a service business send review requests?", a: "Within a day or two of completing the job. Customers review when the work is fresh and they are satisfied. A polite tone protects your brand and encourages honest feedback." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the customer confirms they are happy. Asking too early feels transactional. Timing and a direct link matter more than perfect wording." },
      { q: "Email or SMS for service businesses?", a: "SMS works well because clients check phones. Email is better for longer messages with details. Customers appreciate businesses that ask respectfully and mean it. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "What if the job had issues?", a: "Do not send a review request until issues are resolved. Fix problems first, then ask for feedback once the client is happy. It is okay to test a few versions and keep what works best." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my service business.",
  },
  {
    slug: "google-review-request-product-template",
    title: "Google Review Request Template for Products (Copy and Paste)",
    description: "A Google review request template for product based businesses. Copy it for email, SMS, or WhatsApp and send it after customers receive items.",
    h1: "Google Review Request Template for Products",
    intro: "Product businesses get reviews best after customers receive and use items. This template works for email, SMS, or WhatsApp and keeps it short. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thanks for buying [Product] from [Business]! We hope you love it. If you have a moment, we would appreciate a Google review: [Review Link]. Thank you! Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
      {
        heading: "After delivery or pickup",
        body: "Send the request after the customer confirms they received the product. Timing matters: customers review when they have used or tried the item. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Send after delivery confirmation",
          "Mention the product they bought",
          "Keep it under 3 lines for SMS",
        ],
      },
      {
        heading: "For repeat buyers",
        body: "Thanks for shopping with [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps other shoppers find us: [Review Link]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "When should a product business send review requests?", a: "After delivery is confirmed or after pickup. Customers need time to receive and try the product before reviewing. Simple requests get answered, complicated ones get ignored." },
      { q: "Should I send to every customer?", a: "Yes, but personalize with the product name or order date. Generic messages get ignored more often. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Email or SMS for product businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many stores use both depending on customer preference. This works for most small businesses and is easy to personalize." },
      { q: "What if the product had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. You can adjust the wording to match your brand and audience." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my product business.",
  },
  {
    slug: "google-review-request-subscription-template",
    title: "Google Review Request Template for Subscriptions (Copy and Paste)",
    description: "A Google review request template for subscription businesses like boxes, memberships, and services. Copy and send it to happy subscribers.",
    h1: "Google Review Request Template for Subscriptions",
    intro: "Subscription businesses get reviews best from long term happy customers. This template works for email or WhatsApp and feels personal. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for being a subscriber to [Business] for [Duration]! We hope you are enjoying [Product or Service]. If you have a moment, we would appreciate a Google review: [Review Link]. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
      {
        heading: "After a renewal or milestone",
        body: "Send the request after a renewal, a milestone, or a positive check in. Long term subscribers are your best reviewers. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Send after renewals or milestones",
          "Mention how long they have been subscribed",
          "Keep it warm and personal",
        ],
      },
      {
        heading: "For new subscribers",
        body: "Thanks for subscribing to [Business], [Name]! We hope you love [Product or Service]. If you have a minute, a Google review helps us grow: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
    ],
    faqs: [
      { q: "When should a subscription business send review requests?", a: "After renewals, milestones, or positive check ins. Long term subscribers are your best reviewers. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I ask new subscribers?", a: "Yes, but wait until they have received a few boxes or used the service. New subscribers need time to form an opinion. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Email or WhatsApp for subscriptions?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many subscription businesses use both. A clear link and a short message get more responses every time." },
      { q: "What if a subscriber is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my subscription business.",
  },
  {
    slug: "google-review-request-course-template",
    title: "Google Review Request Template for Courses (Copy and Paste)",
    description: "A Google review request template for online courses, workshops, and training programs. Copy it for students and send it after completion.",
    h1: "Google Review Request Template for Courses",
    intro: "Course creators get reviews best after students finish. This template works for email or WhatsApp and celebrates their achievement. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], congratulations on completing [Course Name]! We hope you found it valuable. If you have a moment, we would love a Google review: [Review Link]. Your feedback helps future students. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
      {
        heading: "After course completion",
        body: "Send the request within a week of course completion. Students review when the material is fresh and they feel accomplished. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Send after completion certificates",
          "Mention the course name or topic",
          "Thank them for learning with you",
        ],
      },
      {
        heading: "For workshops or webinars",
        body: "Thanks for attending [Workshop Name], [Name]! We hope you learned a lot. If you have a minute, a Google review helps us reach more people: [Review Link]. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
    ],
    faqs: [
      { q: "When should a course creator send review requests?", a: "Within a week of course completion. Students review when the material is fresh and they feel accomplished. Honest, voluntary requests are always the safest approach." },
      { q: "Should I ask students who dropped out?", a: "No. Only ask students who completed the course or attended fully. Dropouts rarely respond and may leave unfair reviews. Short, friendly messages get read more often than long ones." },
      { q: "Email or WhatsApp for courses?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many course creators use both. Personalizing the first name makes a big difference in replies." },
      { q: "What if a student is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Do not overthink the wording, just be genuine and brief." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my online course or workshop.",
  },
  {
    slug: "google-review-request-event-template",
    title: "Google Review Request Template for Events (Copy and Paste)",
    description: "A Google review request template for event planners, venues, and organizers. Copy it and send it after events end.",
    h1: "Google Review Request Template for Events",
    intro: "Events get reviews best right after they end. This template works for email or WhatsApp and celebrates the success of the event. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for attending [Event Name] on [Date]! We hope you had a great time. If you have a moment, we would appreciate a Google review: [Review Link]. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
      {
        heading: "After the event ends",
        body: "Send the request within 24 to 48 hours of the event ending. Attendees review when the experience is fresh and they are still excited. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
        bullets: [
          "Send within 48 hours of the event",
          "Mention the event name or venue",
          "Thank them for attending",
        ],
      },
      {
        heading: "For repeat attendees",
        body: "Thanks for coming back to [Event Name], [Name]! We appreciate your support. If you have a minute, a Google review helps us grow: [Review Link]. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
    ],
    faqs: [
      { q: "When should an event organizer send review requests?", a: "Within 24 to 48 hours of the event ending. Attendees review when the experience is fresh and they are still excited. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Should I send to every attendee?", a: "Yes, but personalize with the event name or date. Generic messages get ignored more often. It gives customers a simple way to help without feeling pressured." },
      { q: "Email or WhatsApp for events?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many organizers use both. A polite tone protects your brand and encourages honest feedback. Timing and a direct link matter more than perfect wording." },
      { q: "What if the event had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once attendees are happy. Customers appreciate businesses that ask respectfully and mean it." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my event or venue.",
  },
  {
    slug: "google-review-request-webinar-template",
    title: "Google Review Request Template for Webinars (Copy and Paste)",
    description: "A Google review request template for webinar hosts and online educators. Copy it for email or WhatsApp and send it after sessions end.",
    h1: "Google Review Request Template for Webinars",
    intro: "Webinar hosts get reviews best right after sessions end. This template works for email or WhatsApp and thanks attendees for their time. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for attending [Webinar Name] on [Date]! We hope you found it valuable. If you have a moment, we would appreciate a Google review: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
      {
        heading: "After the webinar ends",
        body: "Send the request within 24 hours of the webinar ending. Attendees review when the content is fresh and they feel they learned something. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Send within 24 hours of the session",
          "Mention the webinar topic or date",
          "Thank them for their time",
        ],
      },
      {
        heading: "For repeat attendees",
        body: "Thanks for joining [Webinar Name] again, [Name]! We appreciate your support. If you have a minute, a Google review helps us reach more people: [Review Link]. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
    ],
    faqs: [
      { q: "When should a webinar host send review requests?", a: "Within 24 hours of the session ending. Attendees review when the content is fresh and they feel they learned something. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "Should I send to every attendee?", a: "Yes, but personalize with the webinar name or topic. Generic messages get ignored more often. It is okay to test a few versions and keep what works best." },
      { q: "Email or WhatsApp for webinars?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many hosts use both. Simple requests get answered, complicated ones get ignored. It is a simple, honest approach that keeps customers comfortable." },
      { q: "What if the webinar had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once attendees are happy. This works for most small businesses and is easy to personalize." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my webinar or online workshop.",
  },
  {
    slug: "google-review-request-consultation-template",
    title: "Google Review Request Template for Consultations (Copy and Paste)",
    description: "A Google review request template for consultants, coaches, and advisors. Copy it and send it after a successful consultation call.",
    h1: "Google Review Request Template for Consultations",
    intro: "Consultants get reviews best after clients see results. This template works for email or WhatsApp and feels personal, not salesy. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your consultation with [Business] on [Date]. We hope you found it valuable. If you have a moment, we would appreciate a Google review: [Review Link]. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "After a successful session",
        body: "Send the request within a day or two of the consultation. Clients review when they have had time to think about the advice and see results. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Send after the consultation ends",
          "Mention the topic or date",
          "Thank them for their trust",
        ],
      },
      {
        heading: "For returning clients",
        body: "Thanks for working with [Business] again, [Name]! We appreciate your trust. If you have a minute, a Google review helps us grow: [Review Link]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "When should a consultant send review requests?", a: "Within a day or two of the consultation. Clients review when they have had time to think about the advice and see results. You can adjust the wording to match your brand and audience." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the client confirms they are happy. Asking too early feels transactional. Keeping it voluntary and pressure free protects your reputation." },
      { q: "Email or WhatsApp for consultants?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many consultants use both. Customers respond better when the ask feels personal and low effort." },
      { q: "What if the consultation had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the client is happy. Consistency matters more than fancy wording when asking for reviews." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my consulting or coaching business.",
  },
  {
    slug: "google-review-request-quote-template",
    title: "Google Review Request Template After Sending a Quote (Copy and Paste)",
    description: "A Google review request template for businesses that send quotes or estimates. Copy it and send it after a client accepts or completes work.",
    h1: "Google Review Request Template After Sending a Quote",
    intro: "Quote based businesses get reviews best after work is done. This template works for contractors, agencies, and service providers. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing [Business] for your [Project Type]! We hope you are happy with the results. If you have a moment, we would appreciate a Google review: [Review Link]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "After the quote is accepted",
        body: "Send the request after the client accepts the quote and the work is complete. Timing matters: clients review when the project is fresh in their mind. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Send after work is complete",
          "Mention the project type or quote amount",
          "Thank them for their trust",
        ],
      },
      {
        heading: "For clients who did not accept",
        body: "If a client did not accept your quote, do not send a review request. Instead, send a thank you note and stay in touch for future projects. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests after quotes?", a: "After the client accepts the quote and the work is complete. Clients review when the project is fresh and they are satisfied. A clear link and a short message get more responses every time." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the client confirms they are happy. Asking too early feels transactional. It is fine to adapt the template to fit your business style." },
      { q: "Email or SMS for quote based businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
      { q: "What if the client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the client is happy. Personalizing the first name makes a big difference in replies." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my quote based business.",
  },
  {
    slug: "google-review-request-estimate-template",
    title: "Google Review Request Template After Estimate (Copy and Paste)",
    description: "A Google review request template for businesses that send estimates. Copy it and send it after a client accepts or completes work.",
    h1: "Google Review Request Template After Sending an Estimate",
    intro: "Estimate based businesses get reviews best after work is done. This template works for contractors, agencies, and service providers. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing [Business] for your [Project Type]! We hope you are happy with the results. If you have a moment, we would appreciate a Google review: [Review Link]. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "After the estimate is accepted",
        body: "Send the request after the client accepts the estimate and the work is complete. Timing matters: clients review when the project is fresh in their mind. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Send after work is complete",
          "Mention the project type or estimate amount",
          "Thank them for their trust",
        ],
      },
      {
        heading: "For clients who did not accept",
        body: "If a client did not accept your estimate, do not send a review request. Instead, send a thank you note and stay in touch for future projects. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests after estimates?", a: "After the client accepts the estimate and the work is complete. Clients review when the project is fresh and they are satisfied. Do not overthink the wording, just be genuine and brief." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the client confirms they are happy. Asking too early feels transactional. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Email or SMS for estimate based businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. It gives customers a simple way to help without feeling pressured." },
      { q: "What if the client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the client is happy. A polite tone protects your brand and encourages honest feedback." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my estimate based business.",
  },
  {
    slug: "google-review-request-invoice-template",
    title: "Google Review Request Template After Invoice (Copy and Paste)",
    description: "A Google review request template for businesses that send invoices. Copy it and send it after payment is received or work is complete.",
    h1: "Google Review Request Template After Sending an Invoice",
    intro: "Invoice based businesses get reviews best after payment is received. This template works for freelancers, agencies, and service providers. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your payment to [Business]! We hope you are happy with [Product or Service]. If you have a moment, we would appreciate a Google review: [Review Link]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "After payment is received",
        body: "Send the request after payment is received and the customer confirms they are happy. Timing matters: customers review when the transaction is complete. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Send after payment is confirmed",
          "Mention the invoice or project",
          "Thank them for their business",
        ],
      },
      {
        heading: "For repeat customers",
        body: "Thanks for working with [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests after invoices?", a: "After payment is received and the customer confirms they are happy. Customers review when the transaction is complete. Timing and a direct link matter more than perfect wording." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the customer confirms they are happy. Asking too early feels transactional. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Email or SMS for invoice based businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Keep it brief, friendly, and free of pressure or incentives. It is okay to test a few versions and keep what works best." },
      { q: "What if the customer is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. Simple requests get answered, complicated ones get ignored." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my invoice based business.",
  },
  {
    slug: "google-review-request-payment-template",
    title: "Google Review Request Template After Payment (Copy and Paste)",
    description: "A Google review request template for businesses that send payment requests. Copy it and send it after payment is received or work is complete.",
    h1: "Google Review Request Template After Payment",
    intro: "Payment based businesses get reviews best after payment is received. This template works for freelancers, agencies, and service providers. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your payment to [Business]! We hope you are happy with [Product or Service]. If you have a moment, we would appreciate a Google review: [Review Link]. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "After payment is received",
        body: "Send the request after payment is received and the customer confirms they are happy. Timing matters: customers review when the transaction is complete. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after payment is confirmed",
          "Mention the payment or project",
          "Thank them for their business",
        ],
      },
      {
        heading: "For repeat customers",
        body: "Thanks for working with [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests after payment?", a: "After payment is received and the customer confirms they are happy. Customers review when the transaction is complete. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the customer confirms they are happy. Asking too early feels transactional. This works for most small businesses and is easy to personalize." },
      { q: "Email or SMS for payment based businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. You can adjust the wording to match your brand and audience." },
      { q: "What if the customer is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. Keeping it voluntary and pressure free protects your reputation." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my payment based business.",
  },
  {
    slug: "google-review-request-delivery-template",
    title: "Google Review Request Template After Delivery (Copy and Paste)",
    description: "A Google review request template for delivery based businesses. Copy it and send it after orders are delivered or services are completed.",
    h1: "Google Review Request Template After Delivery",
    intro: "Delivery businesses get reviews best after orders arrive. This template works for restaurants, stores, and service providers. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], your order from [Business] was delivered on [Date]! We hope you love your [Product or Service]. If you have a moment, we would appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After delivery confirmation",
        body: "Send the request a day or two after the delivery is confirmed. Customers review when they have used the product or received it safely. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send after delivery is confirmed",
          "Mention the product or service",
          "Keep it under 3 lines for SMS",
        ],
      },
      {
        heading: "For repeat customers",
        body: "Thanks for ordering from [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps other customers find us: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should a delivery business send review requests?", a: "1 to 2 days after delivery is confirmed. Customers need time to receive and use the product before reviewing. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I send to every customer?", a: "Yes, but personalize with the product name or order date. Generic messages get ignored more often. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Email or SMS for delivery businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both depending on customer preference. A clear link and a short message get more responses every time." },
      { q: "What if the delivery had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my delivery business.",
  },
  {
    slug: "google-review-request-pickup-template",
    title: "Google Review Request Template After Pickup (Copy and Paste)",
    description: "A Google review request template for businesses that offer pickup or collection. Copy it and send it after customers pick up orders.",
    h1: "Google Review Request Template After Pickup",
    intro: "Pickup based businesses get reviews best after customers collect orders. This template works for stores, restaurants, and service providers. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thanks for picking up your order from [Business]! We hope you love your [Product or Service]. If you have a moment, we would appreciate a Google review: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After pickup is complete",
        body: "Send the request a day or two after the customer picks up their order. Customers review when they have had time to try the product. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after pickup is confirmed",
          "Mention the product or order",
          "Keep it under 3 lines for SMS",
        ],
      },
      {
        heading: "For repeat customers",
        body: "Thanks for picking up from [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps other customers find us: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a pickup business send review requests?", a: "1 to 2 days after the customer picks up their order. Customers need time to try the product before reviewing. Honest, voluntary requests are always the safest approach." },
      { q: "Should I send to every customer?", a: "Yes, but personalize with the product name or order date. Generic messages get ignored more often. Short, friendly messages get read more often than long ones." },
      { q: "Email or SMS for pickup businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both depending on customer preference. Personalizing the first name makes a big difference in replies." },
      { q: "What if the pickup had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. Do not overthink the wording, just be genuine and brief." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my pickup based business.",
  },
  {
    slug: "google-review-request-appointment-template",
    title: "Google Review Request Template After Appointment (Copy and Paste)",
    description: "A Google review request template for appointment based businesses like salons, clinics, and consultants. Copy and send it after visits.",
    h1: "Google Review Request Template After Appointment",
    intro: "Appointment businesses get reviews best right after visits. This template works for salons, clinics, consultants, and service providers. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your appointment at [Business] on [Date]! We hope you are happy with your experience. If you have a moment, we would appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After the appointment ends",
        body: "Send the request within 24 to 48 hours of the appointment. Customers review when the experience is fresh and they are still happy. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send within 48 hours of the visit",
          "Mention the appointment type or date",
          "Thank them for choosing you",
        ],
      },
      {
        heading: "For returning clients",
        body: "Thanks for coming back to [Business], [Name]! We appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should an appointment business send review requests?", a: "Within 24 to 48 hours of the appointment. Customers review when the experience is fresh and they are still happy. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Should I send to every client?", a: "Yes, but personalize with the appointment type or date. Generic messages get ignored more often. It gives customers a simple way to help without feeling pressured." },
      { q: "Email or WhatsApp for appointments?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many businesses use both. A polite tone protects your brand and encourages honest feedback. Timing and a direct link matter more than perfect wording." },
      { q: "What if the appointment had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the client is happy. Customers appreciate businesses that ask respectfully and mean it." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my appointment based business.",
  },
  {
    slug: "google-review-request-booking-template",
    title: "Google Review Request Template After Booking (Copy and Paste)",
    description: "A Google review request template for booking based businesses like tours, activities, and reservations. Copy and send it after experiences.",
    h1: "Google Review Request Template After Booking",
    intro: "Booking businesses get reviews best after experiences end. This template works for tours, activities, and reservations. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for booking [Experience] with [Business]! We hope you had a great time. If you have a moment, we would appreciate a Google review: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After the booking is complete",
        body: "Send the request within 24 to 48 hours of the experience ending. Customers review when the experience is fresh and they are still excited. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send within 48 hours of the experience",
          "Mention the booking or activity",
          "Thank them for choosing you",
        ],
      },
      {
        heading: "For repeat customers",
        body: "Thanks for booking with [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a booking business send review requests?", a: "Within 24 to 48 hours of the experience ending. Customers review when the experience is fresh and they are still excited. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "Should I send to every customer?", a: "Yes, but personalize with the booking or activity name. Generic messages get ignored more often. It is okay to test a few versions and keep what works best." },
      { q: "Email or WhatsApp for bookings?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many businesses use both. Simple requests get answered, complicated ones get ignored. It is a simple, honest approach that keeps customers comfortable." },
      { q: "What if the experience had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. This works for most small businesses and is easy to personalize." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my booking based business.",
  },
  {
    slug: "google-review-request-reservation-template",
    title: "Google Review Request Template After Reservation (Copy and Paste)",
    description: "A Google review request template for reservation based businesses like restaurants, hotels, and venues. Copy and send it after visits.",
    h1: "Google Review Request Template After Reservation",
    intro: "Reservation businesses get reviews best after guests leave. This template works for restaurants, hotels, and venues. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your reservation at [Business] on [Date]! We hope you enjoyed your visit. If you have a moment, we would appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After the reservation ends",
        body: "Send the request within 24 to 48 hours of the visit ending. Guests review when the experience is fresh and they are still happy. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send within 48 hours of the visit",
          "Mention the reservation or date",
          "Thank them for choosing you",
        ],
      },
      {
        heading: "For repeat guests",
        body: "Thanks for reserving with [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should a reservation business send review requests?", a: "Within 24 to 48 hours of the visit ending. Guests review when the experience is fresh and they are still happy. You can adjust the wording to match your brand and audience." },
      { q: "Should I send to every guest?", a: "Yes, but personalize with the reservation or date. Generic messages get ignored more often. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
      { q: "Email or WhatsApp for reservations?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many businesses use both. Consistency matters more than fancy wording when asking for reviews. A clear link and a short message get more responses every time." },
      { q: "What if the visit had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the guest is happy. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my reservation based business.",
  },
  {
    slug: "google-review-request-order-template",
    title: "Google Review Request Template After Order (Copy and Paste)",
    description: "A Google review request template for order based businesses like stores, restaurants, and online shops. Copy and send it after orders.",
    h1: "Google Review Request Template After Order",
    intro: "Order based businesses get reviews best after customers receive orders. This template works for stores, restaurants, and online shops. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], your order from [Business] was completed on [Date]! We hope you love your [Product or Service]. If you have a moment, we would appreciate a Google review: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After the order is complete",
        body: "Send the request a day or two after the order is completed. Customers review when they have used the product or received it safely. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after order completion",
          "Mention the product or order",
          "Keep it under 3 lines for SMS",
        ],
      },
      {
        heading: "For repeat customers",
        body: "Thanks for ordering from [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps other customers find us: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should an order based business send review requests?", a: "1 to 2 days after the order is completed. Customers need time to receive and use the product before reviewing. Honest, voluntary requests are always the safest approach." },
      { q: "Should I send to every customer?", a: "Yes, but personalize with the product name or order date. Generic messages get ignored more often. Short, friendly messages get read more often than long ones." },
      { q: "Email or SMS for order based businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both depending on customer preference. Personalizing the first name makes a big difference in replies." },
      { q: "What if the order had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. Do not overthink the wording, just be genuine and brief." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my order based business.",
  },
  {
    slug: "google-review-request-purchase-template",
    title: "Google Review Request Template After Purchase (Copy and Paste)",
    description: "A Google review request template for purchase based businesses like stores, online shops, and markets. Copy and send it after purchases.",
    h1: "Google Review Request Template After Purchase",
    intro: "Purchase based businesses get reviews best after customers buy. This template works for stores, online shops, and markets. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your purchase from [Business]! We hope you love your [Product]. If you have a moment, we would appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After the purchase is complete",
        body: "Send the request a day or two after the purchase is complete. Customers review when they have had time to use the product. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send after purchase completion",
          "Mention the product or purchase",
          "Keep it under 3 lines for SMS",
        ],
      },
      {
        heading: "For repeat customers",
        body: "Thanks for shopping with [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps other customers find us: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should a purchase based business send review requests?", a: "1 to 2 days after the purchase is complete. Customers need time to use the product before reviewing. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Should I send to every customer?", a: "Yes, but personalize with the product name or purchase date. Generic messages get ignored more often. It gives customers a simple way to help without feeling pressured." },
      { q: "Email or SMS for purchase based businesses?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both depending on customer preference. A polite tone protects your brand and encourages honest feedback." },
      { q: "What if the purchase had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. Timing and a direct link matter more than perfect wording." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my purchase based business.",
  },
  {
    slug: "google-review-request-subscription-renewal-template",
    title: "Google Review Request After Subscription Renewal (Copy and Paste)",
    description: "A Google review request template for subscription renewals. Copy it and send it to customers who renew their subscriptions.",
    h1: "Google Review Request Template After Subscription Renewal",
    intro: "Subscription renewals are a great time to ask for reviews. This template works for boxes, memberships, and services. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for renewing your subscription to [Business]! We are glad you are staying with us. If you have a moment, we would appreciate a Google review: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After the renewal is complete",
        body: "Send the request after the renewal is confirmed. Customers review when they have decided to stay and are happy with the service. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Send after renewal is confirmed",
          "Mention the subscription or renewal date",
          "Thank them for staying",
        ],
      },
      {
        heading: "For long term subscribers",
        body: "Thanks for being a subscriber to [Business] for [Duration], [Name]! We appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "When should a subscription business send review requests after renewals?", a: "After the renewal is confirmed. Customers review when they have decided to stay and are happy with the service. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Should I ask new subscribers?", a: "Yes, but wait until they have received a few boxes or used the service. New subscribers need time to form an opinion. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "Email or WhatsApp for subscriptions?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many subscription businesses use both. It is okay to test a few versions and keep what works best." },
      { q: "What if a subscriber is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Simple requests get answered, complicated ones get ignored." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my subscription renewal customers.",
  },
  {
    slug: "google-review-request-referral-template",
    title: "Google Review Request Template for Referrals (Copy and Paste)",
    description: "A Google review request template for customers who refer friends or family. Copy it and send it to referrers who are happy.",
    h1: "Google Review Request Template for Referrals",
    intro: "Referrers are your happiest customers. This template works for businesses with referral programs or word of mouth growth. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for referring [Friend Name] to [Business]! We really appreciate your trust. If you have a moment, we would love a Google review: [Review Link]. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
      {
        heading: "After a successful referral",
        body: "Send the request after the referred customer completes a purchase or service. Referrers review when they see their friend is happy. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Send after the referral converts",
          "Mention the friend or referral",
          "Thank them for spreading the word",
        ],
      },
      {
        heading: "For repeat referrers",
        body: "Thanks for referring more friends to [Business], [Name]! We appreciate your support. If you have a minute, a Google review helps us grow: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to referrers?", a: "After the referred customer completes a purchase or service. Referrers review when they see their friend is happy. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I ask referrers who have not referred?", a: "No. Only ask customers who have actually referred someone. Non referrers may not feel connected enough to review. This works for most small businesses and is easy to personalize." },
      { q: "Email or WhatsApp for referrers?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many businesses use both. You can adjust the wording to match your brand and audience." },
      { q: "What if the referral did not convert?", a: "Do not send a review request. Instead, thank them for the referral attempt and stay in touch for future opportunities. Keeping it voluntary and pressure free protects your reputation." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my referral customers.",
  },
  {
    slug: "google-review-request-loyalty-member-template",
    title: "Google Review Request Template for Loyalty Members (Copy and Paste)",
    description: "A Google review request template for loyalty program members. Copy it and send it to members who are engaged and happy.",
    h1: "Google Review Request Template for Loyalty Members",
    intro: "Loyalty members are your best reviewers. This template works for points programs, memberships, and rewards clubs. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for being a loyalty member at [Business] for [Duration]! We appreciate your support. If you have a moment, we would love a Google review: [Review Link]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "After earning points or rewards",
        body: "Send the request after a member earns points, redeems rewards, or reaches a milestone. Engaged members are most likely to review. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
        bullets: [
          "Send after earning points or rewards",
          "Mention their membership tier or points",
          "Thank them for their loyalty",
        ],
      },
      {
        heading: "For VIP members",
        body: "Thanks for being a VIP member at [Business], [Name]! We really appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to loyalty members?", a: "After earning points, redeeming rewards, or reaching milestones. Engaged members are most likely to review. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I ask inactive members?", a: "No. Only ask members who are active and engaged. Inactive members rarely respond and may leave unfair reviews. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Email or SMS for loyalty programs?", a: "Email works well for longer messages, SMS gets faster replies. Many programs use both. A clear link and a short message get more responses every time." },
      { q: "What if a member is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my loyalty program members.",
  },
  {
    slug: "google-review-request-vip-customer-template",
    title: "Google Review Request Template for VIP Customers (Copy and Paste)",
    description: "A Google review request template for VIP or high value customers. Copy it and send it to your best clients with a personal touch.",
    h1: "Google Review Request Template for VIP Customers",
    intro: "VIP customers are your best reviewers. This template works for businesses with high value clients or special relationships. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for being a valued VIP customer of [Business]! We really appreciate your trust. If you have a moment, we would love a Google review: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
      {
        heading: "After a special purchase or service",
        body: "Send the request after a high value purchase, a special service, or a milestone. VIP customers review when they feel appreciated. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Send after special purchases or services",
          "Mention their VIP status or history",
          "Keep it personal and warm",
        ],
      },
      {
        heading: "For long term VIPs",
        body: "Thanks for being with [Business] for [Duration], [Name]! We really appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to VIP customers?", a: "After special purchases, services, or milestones. VIP customers review when they feel appreciated and valued. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
      { q: "Should I ask all VIPs?", a: "Yes, but personalize with their history or status. VIP customers respond better to personal messages. Personalizing the first name makes a big difference in replies." },
      { q: "Email or SMS for VIPs?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Do not overthink the wording, just be genuine and brief. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if a VIP is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my VIP customers.",
  },
  {
    slug: "google-review-request-new-customer-template",
    title: "Google Review Request Template for New Customers (Copy and Paste)",
    description: "A Google review request template for first time customers. Copy it and send it after their first purchase or visit.",
    h1: "Google Review Request Template for New Customers",
    intro: "New customers are eager to share their first experience. This template works for stores, restaurants, and service providers. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], welcome to [Business]! Thanks for your first [Purchase or Visit]. We hope you love your experience. If you have a moment, we would appreciate a Google review: [Review Link]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "After the first purchase or visit",
        body: "Send the request within a day or two of the first interaction. New customers review when the experience is fresh and they are excited. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Send after the first purchase or visit",
          "Mention their first order or visit",
          "Thank them for trying you",
        ],
      },
      {
        heading: "For first time visitors",
        body: "Thanks for visiting [Business] for the first time, [Name]! We hope you enjoyed your experience. If you have a minute, a Google review helps us grow: [Review Link]. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to new customers?", a: "Within a day or two of the first interaction. New customers review when the experience is fresh and they are excited. A polite tone protects your brand and encourages honest feedback." },
      { q: "Should I ask all new customers?", a: "Yes, but personalize with their first order or visit. Generic messages get ignored more often. Timing and a direct link matter more than perfect wording." },
      { q: "Email or SMS for new customers?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Customers appreciate businesses that ask respectfully and mean it. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "What if the first experience had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the customer is happy. It is okay to test a few versions and keep what works best." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my new customers.",
  },
  {
    slug: "google-review-request-returning-customer-template",
    title: "Google Review Request for Returning Customers (Copy and Paste)",
    description: "A Google review request template for customers who come back. Copy it and send it to repeat customers who are loyal.",
    h1: "Google Review Request Template for Returning Customers",
    intro: "Returning customers are your most loyal reviewers. This template works for stores, restaurants, and service providers. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thanks for coming back to [Business]! We appreciate your loyalty. If you have a moment, we would love a Google review: [Review Link]. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After a repeat purchase or visit",
        body: "Send the request after a repeat purchase, visit, or booking. Returning customers review when they feel appreciated and valued. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Send after a repeat interaction",
          "Mention their loyalty or history",
          "Thank them for coming back",
        ],
      },
      {
        heading: "For long term customers",
        body: "Thanks for being with [Business] for [Duration], [Name]! We really appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to returning customers?", a: "After a repeat purchase, visit, or booking. Returning customers review when they feel appreciated and valued. Simple requests get answered, complicated ones get ignored. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I ask all returning customers?", a: "Yes, but personalize with their history or loyalty. Returning customers respond better to personal messages. This works for most small businesses and is easy to personalize." },
      { q: "Email or SMS for returning customers?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. You can adjust the wording to match your brand and audience." },
      { q: "What if a returning customer is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Keeping it voluntary and pressure free protects your reputation." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my returning customers.",
  },
  {
    slug: "google-review-request-win-back-template",
    title: "Google Review Request Template for Win Back Customers (Copy and Paste)",
    description: "A Google review request template for customers who have not visited in a while. Copy it and send it to win them back.",
    h1: "Google Review Request Template for Win Back Customers",
    intro: "Win back customers are customers who have not visited in a while. This template works for businesses that want to re engage past customers. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], we miss you at [Business]! We hope you are doing well. If you have a moment, we would love to hear about your experience: [Review Link]. We would really appreciate it! Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
      {
        heading: "After a long absence",
        body: "Send the request after a customer has not visited in a while. Win back customers review when they feel remembered and valued. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Send after a long absence",
          "Mention their last visit or purchase",
          "Keep it warm and personal",
        ],
      },
      {
        heading: "For customers who left unhappy",
        body: "If a customer left unhappy, do not send a review request until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to win back customers?", a: "After a customer has not visited in a while. Win back customers review when they feel remembered and valued. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I ask all win back customers?", a: "Yes, but personalize with their history or last visit. Win back customers respond better to personal messages. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Email or SMS for win back customers?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. A clear link and a short message get more responses every time." },
      { q: "What if a win back customer is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my win back customers.",
  },
  {
    slug: "google-review-request-testimonial-template",
    title: "Google Review Request Template for Testimonials (Copy and Paste)",
    description: "A Google review request template for businesses that want testimonials. Copy it and send it to happy customers who can share their story.",
    h1: "Google Review Request Template for Testimonials",
    intro: "Testimonials are powerful social proof. This template works for businesses that want customers to share their experience in detail. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your kind words about [Business]! If you have a moment, we would love to hear more about your experience. Would you be willing to share a testimonial? You can leave a Google review here: [Review Link]. A direct link or QR code removes friction and gets more completed actions.",
      },
      {
        heading: "For detailed testimonials",
        body: "Send the request to customers who have already left positive reviews or mentioned liking your service. They are most likely to share detailed feedback. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Send to customers who already reviewed",
          "Ask for specific details about their experience",
          "Offer to feature their story on your website",
        ],
      },
      {
        heading: "For case studies",
        body: "If a customer has a success story, ask if they would be willing to share it as a case study. You can offer to feature them on your website or social media. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "When should a business ask for testimonials?", a: "After customers have already left positive reviews or mentioned liking your service. They are most likely to share detailed feedback. Honest, voluntary requests are always the safest approach." },
      { q: "Should I offer incentives for testimonials?", a: "No. Never offer gifts, discounts, or favors for testimonials. Keep it honest and voluntary. Short, friendly messages get read more often than long ones. Personalizing the first name makes a big difference in replies." },
      { q: "Email or SMS for testimonials?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Do not overthink the wording, just be genuine and brief. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if a customer is not comfortable sharing?", a: "Respect their decision and do not push. You can always ask other customers who are more willing to share. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a testimonial request template for my happy customers.",
  },
  {
    slug: "google-review-request-case-study-template",
    title: "Google Review Request Template for Case Studies (Copy and Paste)",
    description: "A Google review request template for businesses that want case studies. Copy it and send it to customers with success stories.",
    h1: "Google Review Request Template for Case Studies",
    intro: "Case studies are powerful marketing tools. This template works for businesses that want to showcase customer success stories. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], congratulations on your success with [Business]! We would love to feature your story as a case study. Would you be willing to share your experience? You can leave a Google review here: [Review Link], or we can set up a short interview. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "For customers with results",
        body: "Send the request to customers who have achieved results or seen improvements. They are most likely to share detailed success stories. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
        bullets: [
          "Send to customers with measurable results",
          "Offer to feature their story on your website",
          "Ask for permission to use their name or photo",
        ],
      },
      {
        heading: "For case study interviews",
        body: "If a customer agrees to a case study, schedule a short interview to learn about their experience. You can use their story in marketing materials with their permission. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
    ],
    faqs: [
      { q: "When should a business ask for case studies?", a: "After customers have achieved results or seen improvements. They are most likely to share detailed success stories. A polite tone protects your brand and encourages honest feedback." },
      { q: "Should I offer incentives for case studies?", a: "No. Never offer gifts, discounts, or favors for case studies. Keep it honest and voluntary. Timing and a direct link matter more than perfect wording." },
      { q: "Email or SMS for case studies?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Customers appreciate businesses that ask respectfully and mean it. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "What if a customer is not comfortable sharing?", a: "Respect their decision and do not push. You can always ask other customers who are more willing to share. It is okay to test a few versions and keep what works best." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a case study request template for my successful customers.",
  },
  {
    slug: "google-review-request-referral-program-template",
    title: "Google Review Request Template for Referral Programs (Copy and Paste)",
    description: "A Google review request template for businesses with referral programs. Copy it and send it to customers who refer friends.",
    h1: "Google Review Request Template for Referral Programs",
    intro: "Referral programs are powered by happy customers. This template works for businesses that want to grow through word of mouth. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for being part of our referral program at [Business]! We really appreciate your support. If you have a moment, we would love a Google review: [Review Link]. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
      {
        heading: "After a successful referral",
        body: "Send the request after the referred customer completes a purchase or service. Referrers review when they see their friend is happy. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
        bullets: [
          "Send after the referral converts",
          "Mention the referral program or rewards",
          "Thank them for spreading the word",
        ],
      },
      {
        heading: "For top referrers",
        body: "Thanks for being a top referrer at [Business], [Name]! We really appreciate your support. If you have a minute, a Google review helps us grow: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to referrers?", a: "After the referred customer completes a purchase or service. Referrers review when they see their friend is happy. Simple requests get answered, complicated ones get ignored." },
      { q: "Should I ask referrers who have not referred?", a: "No. Only ask customers who have actually referred someone. Non referrers may not feel connected enough to review. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Email or WhatsApp for referrers?", a: "Email works well for longer messages, WhatsApp gets faster replies. Many businesses use both. This works for most small businesses and is easy to personalize." },
      { q: "What if the referral did not convert?", a: "Do not send a review request. Instead, thank them for the referral attempt and stay in touch for future opportunities. You can adjust the wording to match your brand and audience." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my referral program customers.",
  },
  {
    slug: "google-review-request-ambassador-template",
    title: "Google Review Request Template for Brand Ambassadors (Copy and Paste)",
    description: "A Google review request template for brand ambassadors. Copy it and send it to ambassadors who represent your brand.",
    h1: "Google Review Request Template for Brand Ambassadors",
    intro: "Brand ambassadors are your biggest fans. This template works for businesses that have ambassador programs or partnerships. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for being a brand ambassador for [Business]! We really appreciate your support. If you have a moment, we would love a Google review: [Review Link]. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "After a campaign or collaboration",
        body: "Send the request after a successful campaign, collaboration, or event. Ambassadors review when they feel valued and connected to your brand. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
        bullets: [
          "Send after successful campaigns or events",
          "Mention their ambassador role or contributions",
          "Thank them for representing your brand",
        ],
      },
      {
        heading: "For long term ambassadors",
        body: "Thanks for being an ambassador for [Business] for [Duration], [Name]! We really appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to ambassadors?", a: "After successful campaigns, collaborations, or events. Ambassadors review when they feel valued and connected to your brand. Keeping it voluntary and pressure free protects your reputation." },
      { q: "Should I ask all ambassadors?", a: "Yes, but personalize with their role or contributions. Ambassadors respond better to personal messages. Customers respond better when the ask feels personal and low effort." },
      { q: "Email or SMS for ambassadors?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Consistency matters more than fancy wording when asking for reviews. A clear link and a short message get more responses every time." },
      { q: "What if an ambassador is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my brand ambassadors.",
  },
  {
    slug: "google-review-request-influencer-template",
    title: "Google Review Request Template for Influencers (Copy and Paste)",
    description: "A Google review request template for influencers and content creators. Copy it and send it to influencers who promote your brand.",
    h1: "Google Review Request Template for Influencers",
    intro: "Influencers are powerful partners. This template works for businesses that collaborate with influencers or content creators. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for collaborating with [Business]! We really appreciate your support. If you have a moment, we would love a Google review: [Review Link]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "After a collaboration or campaign",
        body: "Send the request after a successful collaboration, campaign, or content piece. Influencers review when they feel valued and connected to your brand. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Send after successful collaborations or campaigns",
          "Mention their content or contributions",
          "Thank them for promoting your brand",
        ],
      },
      {
        heading: "For repeat collaborators",
        body: "Thanks for working with [Business] again, [Name]! We really appreciate your support. If you have a minute, a Google review helps us grow: [Review Link]. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to influencers?", a: "After successful collaborations, campaigns, or content pieces. Influencers review when they feel valued and connected to your brand. Honest, voluntary requests are always the safest approach." },
      { q: "Should I ask all influencers?", a: "Yes, but personalize with their content or contributions. Influencers respond better to personal messages. Short, friendly messages get read more often than long ones. Personalizing the first name makes a big difference in replies." },
      { q: "Email or SMS for influencers?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Do not overthink the wording, just be genuine and brief. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if an influencer is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my influencer partners.",
  },
  {
    slug: "google-review-request-partner-template",
    title: "Google Review Request Template for Partners (Copy and Paste)",
    description: "A Google review request template for business partners and collaborators. Copy it and send it to partners who work with you.",
    h1: "Google Review Request Template for Partners",
    intro: "Business partners are valuable relationships. This template works for businesses that want to strengthen partner relationships. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for partnering with [Business]! We really appreciate your support. If you have a moment, we would love a Google review: [Review Link]. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
      {
        heading: "After a successful partnership",
        body: "Send the request after a successful partnership, collaboration, or project. Partners review when they feel valued and connected to your business. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
        bullets: [
          "Send after successful partnerships or projects",
          "Mention the partnership or collaboration",
          "Thank them for working with you",
        ],
      },
      {
        heading: "For long term partners",
        body: "Thanks for partnering with [Business] for [Duration], [Name]! We really appreciate your support. If you have a minute, a Google review helps us grow: [Review Link]. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
    ],
    faqs: [
      { q: "When should a business send review requests to partners?", a: "After successful partnerships, collaborations, or projects. Partners review when they feel valued and connected to your business. A polite tone protects your brand and encourages honest feedback." },
      { q: "Should I ask all partners?", a: "Yes, but personalize with the partnership or collaboration. Partners respond better to personal messages. Timing and a direct link matter more than perfect wording. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Email or SMS for partners?", a: "Email works well for longer messages, SMS gets faster replies. Many businesses use both. Keep it brief, friendly, and free of pressure or incentives. It is okay to test a few versions and keep what works best." },
      { q: "What if a partner is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Simple requests get answered, complicated ones get ignored." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my business partners.",
  },
  {
    slug: "google-review-request-freelancer-template",
    title: "Google Review Request Template for Freelancers (Copy and Paste)",
    description: "A Google review request template for freelancers and independent professionals. Copy it and send it to clients after projects are done.",
    h1: "Google Review Request Template for Freelancers",
    intro: "Freelancers get reviews best after projects are delivered. This template works for designers, writers, developers, and consultants. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for hiring me for [Project Type]! I hope you are happy with the results. If you have a moment, I would really appreciate a Google review: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
      {
        heading: "After project delivery",
        body: "Send the request after the project is delivered and the client confirms they are happy. Timing matters: clients review when the work is fresh in their mind. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
        bullets: [
          "Send after project delivery",
          "Mention the project type or deliverable",
          "Thank them for their trust",
        ],
      },
      {
        heading: "For repeat clients",
        body: "Thanks for working with me again, [Name]! I really appreciate your trust. If you have a minute, a Google review helps me grow: [Review Link]. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "When should a freelancer send review requests?", a: "After project delivery and the client confirms they are happy. Clients review when the work is fresh in their mind. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the client confirms they are happy. Asking too early feels transactional. This works for most small businesses and is easy to personalize." },
      { q: "Email or SMS for freelancers?", a: "Email works well for longer messages, SMS gets faster replies. Many freelancers use both. You can adjust the wording to match your brand and audience." },
      { q: "What if the project had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the client is happy. Keeping it voluntary and pressure free protects your reputation." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my freelance business.",
  },
  {
    slug: "google-review-request-coach-template",
    title: "Google Review Request Template for Coaches (Copy and Paste)",
    description: "A Google review request template for coaches, mentors, and trainers. Copy it and send it after clients achieve results or complete programs.",
    h1: "Google Review Request Template for Coaches",
    intro: "Coaches get reviews best after clients see results. This template works for life coaches, business coaches, and fitness trainers. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], congratulations on completing [Program Name]! I am so proud of your progress. If you have a moment, I would love a Google review: [Review Link]. Your feedback helps others. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
      {
        heading: "After a coaching milestone",
        body: "Send the request after a coaching milestone, program completion, or positive check in. Clients review when they feel accomplished and grateful. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Send after program completion or milestones",
          "Mention the coaching program or topic",
          "Celebrate their progress",
        ],
      },
      {
        heading: "For returning clients",
        body: "Thanks for continuing to work with me, [Name]! I really appreciate your trust. If you have a minute, a Google review helps me grow: [Review Link]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "When should a coach send review requests?", a: "After program completion, milestones, or positive check ins. Clients review when they feel accomplished and grateful. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I ask clients who dropped out?", a: "No. Only ask clients who completed the program or are still engaged. Dropouts rarely respond and may leave unfair reviews. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Email or SMS for coaches?", a: "Email works well for longer messages, SMS gets faster replies. Many coaches use both. A clear link and a short message get more responses every time." },
      { q: "What if a client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my coaching business.",
  },
  {
    slug: "google-review-request-tutor-template",
    title: "Google Review Request Template for Tutors (Copy and Paste)",
    description: "A Google review request template for tutors and teachers. Copy it and send it to students or parents after sessions or courses.",
    h1: "Google Review Request Template for Tutors",
    intro: "Tutors get reviews best after students see improvement. This template works for one on one tutoring, group classes, and test prep. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing me as your tutor! I hope you are finding the sessions helpful. If you have a moment, I would really appreciate a Google review: [Review Link]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "After a course or test prep",
        body: "Send the request after a course ends, a test is taken, or a milestone is reached. Students and parents review when they see results. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Send after course completion or test prep",
          "Mention the subject or program",
          "Thank them for their trust",
        ],
      },
      {
        heading: "For parents",
        body: "Thanks for trusting me with [Student Name]'s tutoring, [Parent Name]! If you have a minute, a Google review helps other families find me: [Review Link]. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
    ],
    faqs: [
      { q: "When should a tutor send review requests?", a: "After course completion, test prep, or milestones. Students and parents review when they see results. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
      { q: "Should I ask students or parents?", a: "Ask whoever you communicate with most. If you work with parents, ask them; if you work with students directly, ask them. Personalizing the first name makes a big difference in replies." },
      { q: "Email or SMS for tutors?", a: "Email works well for longer messages, SMS gets faster replies. Many tutors use both. Do not overthink the wording, just be genuine and brief. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if a student is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my tutoring business.",
  },
  {
    slug: "google-review-request-therapist-template",
    title: "Google Review Request Template for Therapists (Copy and Paste)",
    description: "A Google review request template for therapists and counselors. Copy it and send it to clients who have had positive experiences.",
    h1: "Google Review Request Template for Therapists",
    intro: "Therapists get reviews best after clients feel supported. This template works for counselors, psychologists, and mental health professionals. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for trusting me with your sessions. I hope you are finding our work helpful. If you have a moment, I would really appreciate a Google review: [Review Link]. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "After a positive milestone",
        body: "Send the request after a positive milestone, program completion, or a client feels supported. Clients review when they feel valued and helped. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after positive milestones or progress",
          "Keep it confidential and respectful",
          "Never mention session details",
        ],
      },
      {
        heading: "For returning clients",
        body: "Thanks for continuing to work with me, [Name]! I really appreciate your trust. If you have a minute, a Google review helps me reach more people: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a therapist send review requests?", a: "After positive milestones or progress. Clients review when they feel valued and helped. A polite tone protects your brand and encourages honest feedback. Timing and a direct link matter more than perfect wording." },
      { q: "Should I ask all clients?", a: "No. Only ask clients who have had positive experiences and feel comfortable sharing. Respect client privacy and confidentiality. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Email or SMS for therapists?", a: "Email works well for longer messages, SMS gets faster replies. Many therapists use both. Keep it brief, friendly, and free of pressure or incentives. It is okay to test a few versions and keep what works best." },
      { q: "What if a client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Simple requests get answered, complicated ones get ignored." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my therapy practice.",
  },
  {
    slug: "google-review-request-dentist-template",
    title: "Google Review Request Template for Dentists (Copy and Paste)",
    description: "A Google review request template for dentists and dental clinics. Copy it and send it to patients after appointments or procedures.",
    h1: "Google Review Request Template for Dentists",
    intro: "Dentists get reviews best after patients have positive experiences. This template works for dental clinics, orthodontists, and specialists. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for visiting [Dental Practice] on [Date]! We hope you are happy with your experience. If you have a moment, we would appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After a positive appointment",
        body: "Send the request within a day or two of the appointment. Patients review when the experience is fresh and they are still happy. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send after positive appointments",
          "Mention the procedure or visit type",
          "Keep it respectful and professional",
        ],
      },
      {
        heading: "For returning patients",
        body: "Thanks for coming back to [Dental Practice], [Name]! We appreciate your trust. If you have a minute, a Google review helps us grow: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should a dentist send review requests?", a: "Within a day or two of the appointment. Patients review when the experience is fresh and they are still happy. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I ask all patients?", a: "Yes, but personalize with the procedure or visit type. Generic messages get ignored more often. This works for most small businesses and is easy to personalize." },
      { q: "Email or SMS for dentists?", a: "Email works well for longer messages, SMS gets faster replies. Many practices use both. You can adjust the wording to match your brand and audience." },
      { q: "What if a patient is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Keeping it voluntary and pressure free protects your reputation." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my dental practice.",
  },
  {
    slug: "google-review-request-lawyer-template",
    title: "Google Review Request Template for Lawyers (Copy and Paste)",
    description: "A Google review request template for lawyers and law firms. Copy it and send it to clients after cases are resolved or services are complete.",
    h1: "Google Review Request Template for Lawyers",
    intro: "Lawyers get reviews best after clients see results. This template works for attorneys, law firms, and legal service providers. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for trusting me with your [Case Type]! I hope you are happy with the outcome. If you have a moment, I would really appreciate a Google review: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After a case is resolved",
        body: "Send the request after a case is resolved, a service is complete, or a client confirms they are happy. Clients review when they feel supported and successful. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after case resolution or service completion",
          "Mention the case type or service",
          "Keep it confidential and respectful",
        ],
      },
      {
        heading: "For returning clients",
        body: "Thanks for working with me again, [Name]! I really appreciate your trust. If you have a minute, a Google review helps me grow: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a lawyer send review requests?", a: "After a case is resolved or a service is complete. Clients review when they feel supported and successful. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I ask all clients?", a: "Yes, but personalize with the case type or service. Generic messages get ignored more often. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Email or SMS for lawyers?", a: "Email works well for longer messages, SMS gets faster replies. Many lawyers use both. A clear link and a short message get more responses every time." },
      { q: "What if a client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my law firm.",
  },
  {
    slug: "google-review-request-accountant-template",
    title: "Google Review Request Template for Accountants (Copy and Paste)",
    description: "A Google review request template for accountants and bookkeepers. Copy it and send it to clients after tax season or after services are complete.",
    h1: "Google Review Request Template for Accountants",
    intro: "Accountants get reviews best after clients see results. This template works for tax preparers, bookkeepers, and financial advisors. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for trusting me with your [Service Type]! I hope you are happy with the results. If you have a moment, I would really appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After tax season or service completion",
        body: "Send the request after tax season, after services are complete, or after a client confirms they are happy. Clients review when they feel supported and successful. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send after tax season or service completion",
          "Mention the service or season",
          "Keep it confidential and professional",
        ],
      },
      {
        heading: "For returning clients",
        body: "Thanks for working with me again, [Name]! I really appreciate your trust. If you have a minute, a Google review helps me grow: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should an accountant send review requests?", a: "After tax season, after services are complete, or after a client confirms they are happy. Clients review when they feel supported and successful. Honest, voluntary requests are always the safest approach." },
      { q: "Should I ask all clients?", a: "Yes, but personalize with the service or season. Generic messages get ignored more often. Short, friendly messages get read more often than long ones. Personalizing the first name makes a big difference in replies." },
      { q: "Email or SMS for accountants?", a: "Email works well for longer messages, SMS gets faster replies. Many accountants use both. Do not overthink the wording, just be genuine and brief. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if a client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my accounting practice.",
  },
  {
    slug: "google-review-request-financial-advisor-template",
    title: "Google Review Request Template for Financial Advisors (Copy and Paste)",
    description: "A Google review request template for financial advisors and planners. Copy it and send it to clients after successful engagements.",
    h1: "Google Review Request Template for Financial Advisors",
    intro: "Financial advisors get reviews best after clients see results. This template works for planners, advisors, and wealth managers. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for trusting me with your financial planning! I hope you are happy with our work together. If you have a moment, I would really appreciate a Google review: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After a successful engagement",
        body: "Send the request after a successful engagement, a milestone, or a client confirms they are happy. Clients review when they feel supported and successful. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after successful engagements or milestones",
          "Mention the planning or advisory service",
          "Keep it confidential and professional",
        ],
      },
      {
        heading: "For returning clients",
        body: "Thanks for continuing to work with me, [Name]! I really appreciate your trust. If you have a minute, a Google review helps me grow: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a financial advisor send review requests?", a: "After successful engagements, milestones, or when a client confirms they are happy. Clients review when they feel supported and successful. A polite tone protects your brand and encourages honest feedback." },
      { q: "Should I ask all clients?", a: "Yes, but personalize with the service or milestone. Generic messages get ignored more often. Timing and a direct link matter more than perfect wording. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Email or SMS for financial advisors?", a: "Email works well for longer messages, SMS gets faster replies. Many advisors use both. Keep it brief, friendly, and free of pressure or incentives. It is okay to test a few versions and keep what works best." },
      { q: "What if a client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Simple requests get answered, complicated ones get ignored." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my financial advisory practice.",
  },
  {
    slug: "google-review-request-insurance-agent-template",
    title: "Google Review Request Template for Insurance Agents (Copy and Paste)",
    description: "A Google review request template for insurance agents and agencies. Copy it and send it to clients after policies are sold or claims are handled.",
    h1: "Google Review Request Template for Insurance Agents",
    intro: "Insurance agents get reviews best after clients feel protected. This template works for agents, brokers, and agencies. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing [Agency] for your [Insurance Type]! I hope you are happy with our service. If you have a moment, I would really appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After a policy is sold or claim is handled",
        body: "Send the request after a policy is sold, a claim is handled, or a client confirms they are happy. Clients review when they feel supported and protected. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send after policies are sold or claims are handled",
          "Mention the insurance type or service",
          "Keep it professional and respectful",
        ],
      },
      {
        heading: "For returning clients",
        body: "Thanks for continuing to trust [Agency], [Name]! I really appreciate your business. If you have a minute, a Google review helps me grow: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should an insurance agent send review requests?", a: "After policies are sold, claims are handled, or when a client confirms they are happy. Clients review when they feel supported and protected. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I ask all clients?", a: "Yes, but personalize with the insurance type or service. Generic messages get ignored more often. This works for most small businesses and is easy to personalize." },
      { q: "Email or SMS for insurance agents?", a: "Email works well for longer messages, SMS gets faster replies. Many agents use both. You can adjust the wording to match your brand and audience." },
      { q: "What if a client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. Keeping it voluntary and pressure free protects your reputation." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my insurance agency.",
  },
  {
    slug: "google-review-request-travel-agent-template",
    title: "Google Review Request Template for Travel Agents (Copy and Paste)",
    description: "A Google review request template for travel agents and tour operators. Copy it and send it to clients after trips or bookings.",
    h1: "Google Review Request Template for Travel Agents",
    intro: "Travel agents get reviews best after clients return from trips. This template works for agents, tour operators, and travel planners. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], welcome back from [Destination]! I hope you had an amazing trip. If you have a moment, I would really appreciate a Google review: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After a trip or booking",
        body: "Send the request after clients return from trips or after bookings are confirmed. Clients review when they are still excited about their travel experience. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after trips or bookings are complete",
          "Mention the destination or trip type",
          "Celebrate their travel experience",
        ],
      },
      {
        heading: "For repeat travelers",
        body: "Thanks for traveling with me again, [Name]! I really appreciate your trust. If you have a minute, a Google review helps me grow: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a travel agent send review requests?", a: "After clients return from trips or after bookings are confirmed. Clients review when they are still excited about their travel experience. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I ask all clients?", a: "Yes, but personalize with the destination or trip type. Generic messages get ignored more often. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Email or SMS for travel agents?", a: "Email works well for longer messages, SMS gets faster replies. Many agents use both. A clear link and a short message get more responses every time." },
      { q: "What if a client is unhappy?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once they are satisfied. It is fine to adapt the template to fit your business style." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my travel agency.",
  },
  {
    slug: "google-review-request-photographer-template",
    title: "Google Review Request Template for Photographers (Copy and Paste)",
    description: "A Google review request template for photographers and videographers. Copy it and send it to clients after shoots or projects are delivered.",
    h1: "Google Review Request Template for Photographers",
    intro: "Photographers get reviews best after clients see their photos. This template works for wedding, portrait, commercial, and event photographers. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing me for your [Shoot Type]! I hope you love your photos. If you have a moment, I would really appreciate a Google review: [Review Link]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "After photo delivery",
        body: "Send the request after photos are delivered and the client has had time to view them. Clients review when they are excited about their results. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Send after photo delivery",
          "Mention the shoot type or event",
          "Thank them for their trust",
        ],
      },
      {
        heading: "For repeat clients",
        body: "Thanks for hiring me again, [Name]! I really appreciate your trust. If you have a minute, a Google review helps me grow: [Review Link]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should a photographer send review requests?", a: "After photos are delivered and the client has had time to view them. Clients review when they are excited about their results. Honest, voluntary requests are always the safest approach." },
      { q: "Should I ask before or after payment?", a: "After payment is complete and the client confirms they are happy. Asking too early feels transactional. Short, friendly messages get read more often than long ones." },
      { q: "Email or SMS for photographers?", a: "Email works well for longer messages, SMS gets faster replies. Many photographers use both. Personalizing the first name makes a big difference in replies. Do not overthink the wording, just be genuine and brief." },
      { q: "What if the shoot had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the client is happy. This keeps the conversation positive and the ask easy to ignore if needed." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my photography business.",
  },
  {
    slug: "google-review-request-caterer-template",
    title: "Google Review Request Template for Caterers (Copy and Paste)",
    description: "A Google review request template for caterers and food service businesses. Copy it and send it to clients after events or orders.",
    h1: "Google Review Request Template for Caterers",
    intro: "Caterers get reviews best after events end. This template works for wedding caterers, corporate events, and food service businesses. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for choosing [Business] for your [Event Type]! We hope you loved the food and service. If you have a moment, we would appreciate a Google review: [Review Link]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "After an event or order",
        body: "Send the request within 24 to 48 hours of the event or order ending. Clients review when the experience is fresh and they are still happy. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send within 48 hours of the event",
          "Mention the event type or order",
          "Thank them for their business",
        ],
      },
      {
        heading: "For repeat clients",
        body: "Thanks for choosing [Business] again, [Name]! We appreciate your loyalty. If you have a minute, a Google review helps us grow: [Review Link]. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "When should a caterer send review requests?", a: "Within 24 to 48 hours of the event or order ending. Clients review when the experience is fresh and they are still happy. It gives customers a simple way to help without feeling pressured." },
      { q: "Should I ask all clients?", a: "Yes, but personalize with the event type or order. Generic messages get ignored more often. A polite tone protects your brand and encourages honest feedback." },
      { q: "Email or SMS for caterers?", a: "Email works well for longer messages, SMS gets faster replies. Many caterers use both. Timing and a direct link matter more than perfect wording. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "What if the event had issues?", a: "Do not send review requests until issues are resolved. Fix problems first, then ask for feedback once the client is happy. Keep it brief, friendly, and free of pressure or incentives." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Google review request template for my catering business.",
  },
  {
    slug: "respond-to-positive-google-review-template",
    title: "Respond to Positive Google Review Template (Copy and Paste)",
    description: "A ready to use template for replying to positive Google reviews. Copy it, personalize it with the reviewer's name, and post a professional reply.",
    h1: "Respond to Positive Google Review Template",
    intro: "Replying to positive reviews shows future customers you care. This template is warm, short, and easy to personalize for any business. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Thank you so much, [Reviewer Name]! We are thrilled you had a great experience with [Business]. Your kind words mean a lot to our team. We look forward to seeing you again soon! Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "Shorter version",
        body: "Thanks [Reviewer Name]! So happy to hear you enjoyed your [Service or Product]. We appreciate your support and hope to see you again! Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Reply within 24 to 48 hours",
          "Use the reviewer's first name",
          "Mention something specific from the review",
        ],
      },
      {
        heading: "Tips for great replies",
        body: "Keep replies under 3 sentences, thank them by name, and avoid generic phrases. A specific detail from their review makes the reply feel genuine. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "Should I reply to every positive review?", a: "Yes. Replying to positive reviews shows you value feedback and encourages more reviews from future customers. It is okay to test a few versions and keep what works best." },
      { q: "How long should a review reply be?", a: "Keep it short, 2 to 3 sentences. Long replies get ignored, short ones feel more genuine and personal. Simple requests get answered, complicated ones get ignored." },
      { q: "Can I ask for a favor in the reply?", a: "No. Do not ask for anything in review replies. Just thank them and leave the door open for future visits. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I reply to fake positive reviews?", a: "If a positive review looks fake or from a competitor, report it to Google instead of replying. Do not engage with suspicious reviews. This works for most small businesses and is easy to personalize." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a template for replying to positive Google reviews.",
  },
  {
    slug: "respond-to-negative-google-review-template",
    title: "Respond to Negative Google Review Template (Copy and Paste)",
    description: "A professional template for responding to negative Google reviews. Copy it, acknowledge the issue, and invite the customer to connect privately.",
    h1: "Respond to Negative Google Review Template",
    intro: "Negative reviews are chances to show professionalism. This template acknowledges the problem, apologizes sincerely, and moves the conversation offline. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Thank you for your feedback, [Reviewer Name]. We are sorry your experience with [Business] did not meet expectations. We take all feedback seriously and would like to make this right. Please contact us at [Email or Phone] so we can discuss further. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "Shorter version",
        body: "We are sorry to hear about your experience, [Reviewer Name]. Please contact us at [Email or Phone] so we can resolve this for you. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Reply within 24 hours",
          "Never argue or get defensive",
          "Move the conversation offline",
        ],
      },
      {
        heading: "What not to do",
        body: "Do not blame the customer, do not share private details, and do not offer incentives for changing the review. Keep it professional and solution focused. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "Should I reply to negative reviews?", a: "Yes. A professional reply shows other customers you care and can turn a bad review into a trust builder. You can adjust the wording to match your brand and audience." },
      { q: "How fast should I respond?", a: "Within 24 hours. Fast responses show you take feedback seriously and care about customer satisfaction. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
      { q: "Can I ask the customer to remove the review?", a: "Do not ask for removal. Instead, fix the issue and invite them to update their review if they are satisfied. Consistency matters more than fancy wording when asking for reviews." },
      { q: "What if the review is fake?", a: "Report fake reviews to Google instead of replying. Do not engage with suspicious or competitor planted reviews. A clear link and a short message get more responses every time." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a template for responding to negative Google reviews professionally.",
  },
  {
    slug: "respond-to-neutral-google-review-template",
    title: "Respond to Neutral Google Review Template (Copy and Paste)",
    description: "A template for responding to neutral or 3 star Google reviews. Copy it, thank the customer, and invite them to share more feedback.",
    h1: "Respond to Neutral Google Review Template",
    intro: "Neutral reviews are opportunities to learn and improve. This template thanks the customer and invites them to share more feedback privately. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Thank you for your feedback, [Reviewer Name]. We appreciate you taking the time to share your experience with [Business]. If there is anything we can do to improve, please contact us at [Email or Phone]. We look forward to serving you again! If you use this often, save it as a template in your messaging tool.",
      },
      {
        heading: "Shorter version",
        body: "Thanks for your feedback, [Reviewer Name]! We appreciate your honest review. If you have any suggestions for improvement, please contact us at [Email or Phone]. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
        bullets: [
          "Thank them for honest feedback",
          "Invite them to share more privately",
          "Keep it positive and open",
        ],
      },
      {
        heading: "How to improve neutral reviews",
        body: "Neutral reviews often mean the experience was okay but not great. Reach out privately to learn what could have been better and fix the issue for next time. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "Should I reply to neutral reviews?", a: "Yes. Neutral reviews are opportunities to learn and improve. A reply shows you value all feedback. It is fine to adapt the template to fit your business style." },
      { q: "How do I turn a neutral review positive?", a: "Reach out privately to learn what went wrong and fix the issue. Customers often update reviews after good service recovery. Honest, voluntary requests are always the safest approach." },
      { q: "Should I ask for a better review?", a: "No. Never ask customers to change their review. Instead, fix the issue and let them decide if they want to update it. Short, friendly messages get read more often than long ones." },
      { q: "What if the neutral review is vague?", a: "Reply thanking them for feedback and invite them to share more details privately. Specific feedback helps you improve. Personalizing the first name makes a big difference in replies." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a template for responding to neutral Google reviews.",
  },
  {
    slug: "respond-to-fake-google-review-template",
    title: "Respond to Fake Google Review Template (Copy and Paste)",
    description: "A template for responding to fake or suspicious Google reviews. Copy it, stay professional, and report the review to Google if needed.",
    h1: "Respond to Fake Google Review Template",
    intro: "Fake reviews happen. This template helps you respond professionally while you report the review to Google for removal. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "Thank you for your feedback. We take all reviews seriously and would like to learn more about your experience. Please contact us at [Email or Phone] so we can discuss further. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
      {
        heading: "When to report instead",
        body: "If the review is clearly fake, from a competitor, or violates Google policies, report it to Google instead of replying. Do not engage with suspicious reviews. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
        bullets: [
          "Report reviews that violate Google policies",
          "Do not engage with competitor planted reviews",
          "Keep responses professional if you must reply",
        ],
      },
      {
        heading: "How to spot fake reviews",
        body: "Fake reviews often have no specific details, generic complaints, or come from accounts with no other activity. Look for patterns and report suspicious reviews to Google. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
    ],
    faqs: [
      { q: "Should I reply to fake reviews?", a: "If the review is clearly fake, report it to Google instead of replying. Do not engage with suspicious or competitor planted reviews. Do not overthink the wording, just be genuine and brief." },
      { q: "How do I report a fake review?", a: "Use Google's flag feature on the review or the report form in Google Business Profile. Provide evidence if possible. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if Google does not remove the review?", a: "If Google does not remove a fake review, you can dispute it through Google Business Profile support. Keep records of your dispute. It gives customers a simple way to help without feeling pressured." },
      { q: "Can I sue for fake reviews?", a: "In some cases, yes. Consult a lawyer if fake reviews are causing significant harm to your business. A polite tone protects your brand and encourages honest feedback." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a template for responding to fake Google reviews.",
  },
  {
    slug: "respond-to-negative-review-apology-template",
    title: "Respond to Negative Review Apology Template (Copy and Paste)",
    description: "A sincere apology template for responding to negative reviews. Copy it, apologize genuinely, and offer to make things right.",
    h1: "Respond to Negative Review Apology Template",
    intro: "A genuine apology can turn a bad review around. This template acknowledges the mistake, apologizes sincerely, and offers a solution. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "We are truly sorry for your experience, [Reviewer Name]. Your feedback is important to us and we take it seriously. Please contact us at [Email or Phone] so we can make this right. We appreciate the chance to improve. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "When to use this",
        body: "Use this template when the negative review is valid and you made a mistake. A sincere apology is more powerful than a defensive response. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Use when the complaint is valid",
          "Apologize sincerely without excuses",
          "Offer a concrete solution",
        ],
      },
      {
        heading: "Follow up after fixing",
        body: "After fixing the issue, follow up with the customer privately to see if they are satisfied. If they are, they may update their review voluntarily. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
    ],
    faqs: [
      { q: "Should I apologize for negative reviews?", a: "Yes, if the complaint is valid. A sincere apology shows you take feedback seriously and care about customer satisfaction. Timing and a direct link matter more than perfect wording." },
      { q: "How do I apologize without admitting fault?", a: "Apologize for the experience without admitting legal fault. Say you are sorry the customer had a bad experience and you want to make it right." },
      { q: "Should I offer compensation?", a: "You can offer a refund or discount if appropriate, but never offer incentives for changing the review. Focus on fixing the issue. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "What if the customer does not respond?", a: "If the customer does not respond, continue improving based on their feedback. Future customers will see your professional response. Keep it brief, friendly, and free of pressure or incentives." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an apology template for responding to negative reviews.",
  },
  {
    slug: "respond-to-3-star-google-review-template",
    title: "Respond to 3 Star Google Review Template (Copy and Paste)",
    description: "A template for responding to 3 star Google reviews. Copy it, thank the customer, and invite them to share more feedback.",
    h1: "Respond to 3 Star Google Review Template",
    intro: "3 star reviews are neutral but can be turned positive. This template thanks the customer and invites them to share more feedback. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Thank you for your honest feedback, [Reviewer Name]. We appreciate you taking the time to share your experience with [Business]. If there is anything we can do to improve, please contact us at [Email or Phone]. We look forward to serving you again! Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "Shorter version",
        body: "Thanks for your feedback, [Reviewer Name]! We appreciate your honest review. If you have any suggestions for improvement, please contact us at [Email or Phone]. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Thank them for honest feedback",
          "Invite them to share more privately",
          "Keep it positive and open",
        ],
      },
      {
        heading: "How to improve 3 star reviews",
        body: "3 star reviews often mean the experience was okay but not great. Reach out privately to learn what could have been better and fix the issue for next time. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
    ],
    faqs: [
      { q: "Should I reply to 3 star reviews?", a: "Yes. 3 star reviews are opportunities to learn and improve. A reply shows you value all feedback. It is okay to test a few versions and keep what works best." },
      { q: "How do I turn a 3 star review positive?", a: "Reach out privately to learn what went wrong and fix the issue. Customers often update reviews after good service recovery. Simple requests get answered, complicated ones get ignored." },
      { q: "Should I ask for a better review?", a: "No. Never ask customers to change their review. Instead, fix the issue and let them decide if they want to update it. It is a simple, honest approach that keeps customers comfortable." },
      { q: "What if the 3 star review is vague?", a: "Reply thanking them for feedback and invite them to share more details privately. Specific feedback helps you improve. This works for most small businesses and is easy to personalize." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a template for responding to 3 star Google reviews.",
  },
  {
    slug: "respond-to-review-with-complaint-template",
    title: "Respond to Review With Complaint Template (Copy and Paste)",
    description: "A template for responding to reviews that contain complaints. Copy it, acknowledge the issue, and offer to resolve it.",
    h1: "Respond to Review With Complaint Template",
    intro: "Complaints in reviews are chances to show professionalism. This template acknowledges the issue and offers to resolve it privately. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "We are sorry to hear about your experience, [Reviewer Name]. Your feedback is important to us and we take it seriously. Please contact us at [Email or Phone] so we can resolve this for you. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
      {
        heading: "Shorter version",
        body: "We are sorry about your experience, [Reviewer Name]. Please contact us at [Email or Phone] so we can make this right. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Acknowledge the complaint",
          "Apologize sincerely",
          "Move the conversation offline",
        ],
      },
      {
        heading: "Follow up after resolving",
        body: "After resolving the issue, follow up with the customer privately to see if they are satisfied. If they are, they may update their review voluntarily. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
    ],
    faqs: [
      { q: "Should I reply to reviews with complaints?", a: "Yes. A professional reply shows other customers you care and can turn a bad review into a trust builder. You can adjust the wording to match your brand and audience." },
      { q: "How fast should I respond?", a: "Within 24 hours. Fast responses show you take feedback seriously and care about customer satisfaction. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
      { q: "Can I ask the customer to remove the review?", a: "Do not ask for removal. Instead, fix the issue and invite them to update their review if they are satisfied. Consistency matters more than fancy wording when asking for reviews." },
      { q: "What if the complaint is invalid?", a: "If the complaint is invalid, respond politely and explain your side without being defensive. Focus on resolving the issue. A clear link and a short message get more responses every time." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a template for responding to reviews with complaints.",
  },
  {
    slug: "respond-to-review-with-question-template",
    title: "Respond to Review With Question Template (Copy and Paste)",
    description: "A template for responding to reviews that contain questions. Copy it, answer the question, and invite further conversation.",
    h1: "Respond to Review With Question Template",
    intro: "Questions in reviews are opportunities to engage. This template answers the question and invites further conversation. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Thank you for your question, [Reviewer Name]. We are happy to help! Please contact us at [Email or Phone] so we can answer your question and provide more information. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
      {
        heading: "Shorter version",
        body: "Thanks for your question, [Reviewer Name]! Please contact us at [Email or Phone] so we can help you further. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
        bullets: [
          "Acknowledge the question",
          "Invite them to contact you",
          "Keep it helpful and open",
        ],
      },
      {
        heading: "How to handle questions in reviews",
        body: "Questions in reviews are opportunities to engage potential customers. Answer them promptly and helpfully to show your expertise and customer service. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "Should I reply to reviews with questions?", a: "Yes. Questions in reviews are opportunities to engage potential customers. A helpful reply shows your expertise. It is fine to adapt the template to fit your business style." },
      { q: "How do I answer questions in reviews?", a: "Answer the question briefly in the reply and invite them to contact you for more details. Keep it helpful and professional. Honest, voluntary requests are always the safest approach." },
      { q: "Should I move the conversation offline?", a: "Yes. Move detailed conversations offline to protect customer privacy and avoid public disputes. Short, friendly messages get read more often than long ones. Personalizing the first name makes a big difference in replies." },
      { q: "What if the question is about a competitor?", a: "Answer the question professionally and focus on your strengths. Do not badmouth competitors. Do not overthink the wording, just be genuine and brief. This keeps the conversation positive and the ask easy to ignore if needed." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a template for responding to reviews with questions.",
  },
  {
    slug: "respond-to-review-without-reply-template",
    title: "Respond to Review Without Replying Template (Copy and Paste)",
    description: "A template for situations where you choose not to reply to a review. Copy it for internal documentation and decision making.",
    h1: "Respond to Review Without Replying Template",
    intro: "Sometimes not replying is the best choice. This template helps you document why you chose not to reply and what you did instead. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "When not to reply",
        body: "Do not reply to reviews that are fake, from competitors, or violate Google policies. Report them instead of engaging. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
        bullets: [
          "Fake or competitor planted reviews",
          "Reviews that violate Google policies",
          "Reviews that are clearly trolling",
        ],
      },
      {
        heading: "Internal documentation",
        body: "If you choose not to reply, document the decision internally. Note the review, why you chose not to reply, and what action you took instead. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "What to do instead",
        body: "Instead of replying, report the review to Google, block the reviewer if possible, and focus on getting more positive reviews from real customers. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should I not reply to a review?", a: "Do not reply to fake reviews, competitor planted reviews, or reviews that violate Google policies. Report them instead. It gives customers a simple way to help without feeling pressured." },
      { q: "Should I reply to every review?", a: "No. Reply to genuine reviews, but do not engage with fake or suspicious reviews. Focus on real customer feedback. A polite tone protects your brand and encourages honest feedback." },
      { q: "What if I am not sure if a review is fake?", a: "If you are not sure, reply professionally and report the review to Google. You can always dispute it later if needed. Timing and a direct link matter more than perfect wording." },
      { q: "Can I delete negative reviews?", a: "You cannot delete reviews directly, but you can report them to Google if they violate policies. Google decides whether to remove them. Customers appreciate businesses that ask respectfully and mean it." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need guidance on when not to reply to Google reviews.",
  },
  {
    slug: "respond-to-vip-customer-review-template",
    title: "Respond to VIP Customer Review Template (Copy and Paste)",
    description: "A special template for responding to reviews from VIP or high value customers. Copy it, thank them personally, and offer extra appreciation.",
    h1: "Respond to VIP Customer Review Template",
    intro: "VIP customers deserve special attention. This template thanks them personally and offers extra appreciation for their support. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Thank you so much, [Reviewer Name]! We are truly grateful for your support as a valued VIP customer of [Business]. Your kind words mean the world to our team. We look forward to serving you again soon! Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "Shorter version",
        body: "Thanks [Reviewer Name]! We really appreciate your support as a VIP customer. We hope to see you again soon! A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Mention their VIP status",
          "Thank them personally",
          "Offer extra appreciation",
        ],
      },
      {
        heading: "Follow up privately",
        body: "After replying publicly, follow up with VIP customers privately to thank them again and offer any special perks or early access to new products. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "Should I reply differently to VIP reviews?", a: "Yes. VIP customers deserve special attention. A personal reply shows you value their loyalty and support. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "Should I offer incentives to VIPs for reviews?", a: "No. Never offer incentives for reviews, even to VIPs. Keep it honest and voluntary. It is okay to test a few versions and keep what works best." },
      { q: "How do I identify VIP reviewers?", a: "Check your customer database or loyalty program to see if the reviewer is a VIP or high value customer. Simple requests get answered, complicated ones get ignored." },
      { q: "What if a VIP leaves a negative review?", a: "Respond with extra care and urgency. VIP customers deserve priority attention and a personal apology if needed. It is a simple, honest approach that keeps customers comfortable." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a special template for responding to VIP customer reviews.",
  },
  {
    slug: "instagram-bio-template-for-business",
    title: "Instagram Bio Template for Business (Copy and Paste)",
    description: "A ready to use Instagram bio template for businesses. Copy it, add your details, and optimize your profile for followers and customers.",
    h1: "Instagram Bio Template for Business",
    intro: "Your Instagram bio is your first impression. This template helps you create a bio that tells people who you are and what you offer. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "[Business Name]\n[What you do in one line]\n[Location or service area]\n[Link to website or booking]\n[Call to action] Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "Example for a restaurant",
        body: "[Restaurant Name]\nFresh Italian cuisine in the heart of [City]\nOpen daily 11am to 10pm\n[Link to menu or reservations]\nBook your table today! Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
        bullets: [
          "Keep it under 150 characters",
          "Use line breaks for readability",
          "Include a clear call to action",
        ],
      },
      {
        heading: "Tips for a great bio",
        body: "Use keywords people search for, add your location, and include a link to your website or booking page. Update your bio seasonally for promotions. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "How long should an Instagram bio be?", a: "Keep it under 150 characters. Instagram truncates longer bios, so front load the most important information. This works for most small businesses and is easy to personalize." },
      { q: "Should I include a link in my bio?", a: "Yes. Include a link to your website, booking page, or link tree. This is the only clickable link on your profile. You can adjust the wording to match your brand and audience." },
      { q: "Can I use emojis in my bio?", a: "Yes, but use them sparingly. A few relevant emojis can make your bio more readable and friendly. Keeping it voluntary and pressure free protects your reputation." },
      { q: "Should I mention my business hours?", a: "Yes, if you are a local business. Hours help customers know when to visit or contact you. Customers respond better when the ask feels personal and low effort." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an Instagram bio template for my business.",
  },
  {
    slug: "facebook-about-section-template",
    title: "Facebook About Section Template (Copy and Paste)",
    description: "A ready to use Facebook About section template for businesses. Copy it, add your details, and fill out your page completely.",
    h1: "Facebook About Section Template",
    intro: "Your Facebook About section tells customers who you are. This template helps you write a complete, professional About section. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "[Business Name] is a [type of business] located in [City]. We specialize in [products or services]. Our mission is to [mission statement]. Visit us at [address] or contact us at [phone or email]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "Shorter version",
        body: "We are a [type of business] in [City] offering [products or services]. [One sentence about what makes you unique]. Contact us at [phone or email] or visit [website]. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Keep it under 200 characters for the short description",
          "Include your location and contact info",
          "Mention what makes you unique",
        ],
      },
      {
        heading: "Additional sections to fill",
        body: "Fill out all sections: website, phone, email, hours, price range, and categories. Complete profiles get more trust and more clicks. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "How long should a Facebook About section be?", a: "The short description should be under 200 characters. The long description can be longer, up to 1000 characters. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Should I include my business hours?", a: "Yes. Business hours help customers know when to visit or contact you. Update them regularly for holidays. A clear link and a short message get more responses every time." },
      { q: "Can I use keywords in my About section?", a: "Yes. Use keywords people search for like your city, services, and industry. This helps with Facebook search. It is fine to adapt the template to fit your business style." },
      { q: "Should I include a call to action?", a: "Yes. Include a clear call to action like Visit our website, Call now, or Send a message. Honest, voluntary requests are always the safest approach." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Facebook About section template for my business.",
  },
  {
    slug: "linkedin-headline-template-for-business",
    title: "LinkedIn Headline Template for Business (Copy and Paste)",
    description: "A ready to use LinkedIn headline template for businesses and professionals. Copy it, add your details, and optimize your profile.",
    h1: "LinkedIn Headline Template for Business",
    intro: "Your LinkedIn headline appears everywhere you post or comment. This template helps you create a headline that attracts the right audience. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "[Your Name] | [Your Role] at [Company] | [What you do] | [Location] | [Call to action] Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "Example for a consultant",
        body: "Jane Smith | Business Consultant at Smith Consulting | Helping small businesses grow | New York | Book a free consultation Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Keep it under 220 characters",
          "Use keywords people search for",
          "Include a clear value proposition",
        ],
      },
      {
        heading: "Tips for a great headline",
        body: "Use keywords your audience searches for, highlight your value proposition, and include a call to action. Update your headline as your business grows. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "How long should a LinkedIn headline be?", a: "Keep it under 220 characters. LinkedIn truncates longer headlines, so front load the most important information. Short, friendly messages get read more often than long ones." },
      { q: "Should I include my company name?", a: "Yes, if you want to be associated with your company. Many professionals include both their role and company. Personalizing the first name makes a big difference in replies." },
      { q: "Can I use emojis in my headline?", a: "Yes, but use them sparingly. A few relevant emojis can make your headline more readable and friendly. Do not overthink the wording, just be genuine and brief." },
      { q: "Should I update my headline regularly?", a: "Yes. Update your headline when your role, company, or focus changes. Keep it current and relevant. This keeps the conversation positive and the ask easy to ignore if needed." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a LinkedIn headline template for my business or personal brand.",
  },
  {
    slug: "twitter-x-bio-template-for-business",
    title: "Twitter X Bio Template for Business (Copy and Paste)",
    description: "A ready to use Twitter X bio template for businesses. Copy it, add your details, and optimize your profile for followers.",
    h1: "Twitter X Bio Template for Business",
    intro: "Your Twitter bio tells people who you are in 160 characters. This template helps you create a bio that attracts the right followers. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "[What you do] | [Value proposition] | [Location] | [Link to website] | [Call to action] Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
      {
        heading: "Example for a coffee shop",
        body: "Specialty coffee shop in [City] | Fresh roasted beans & handcrafted drinks | Open daily 7am to 6pm | [Link] | Visit us today! Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
        bullets: [
          "Keep it under 160 characters",
          "Use keywords people search for",
          "Include a clear call to action",
        ],
      },
      {
        heading: "Tips for a great bio",
        body: "Use keywords your audience searches for, highlight your value proposition, and include a link to your website. Update your bio seasonally for promotions. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
    ],
    faqs: [
      { q: "How long should a Twitter bio be?", a: "Keep it under 160 characters. Twitter truncates longer bios, so front load the most important information. It gives customers a simple way to help without feeling pressured." },
      { q: "Should I include a link in my bio?", a: "Yes. Include a link to your website or link tree. This is the only clickable link on your profile. A polite tone protects your brand and encourages honest feedback." },
      { q: "Can I use emojis in my bio?", a: "Yes, but use them sparingly. A few relevant emojis can make your bio more readable and friendly. Timing and a direct link matter more than perfect wording." },
      { q: "Should I mention my business hours?", a: "Yes, if you are a local business. Hours help customers know when to visit or contact you. Customers appreciate businesses that ask respectfully and mean it." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Twitter X bio template for my business.",
  },
  {
    slug: "tiktok-bio-template-for-business",
    title: "TikTok Bio Template for Business (Copy and Paste)",
    description: "A ready to use TikTok bio template for businesses. Copy it, add your details, and optimize your profile for followers.",
    h1: "TikTok Bio Template for Business",
    intro: "Your TikTok bio appears on your profile and in search. This template helps you create a bio that attracts the right audience. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "[What you do] | [Value proposition] | [Link to website] | [Call to action] A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "Example for a fitness coach",
        body: "Fitness coach helping busy people get strong | Daily workout tips & meal plans | [Link] | Follow for daily motivation! If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
        bullets: [
          "Keep it under 80 characters",
          "Use keywords people search for",
          "Include a clear call to action",
        ],
      },
      {
        heading: "Tips for a great bio",
        body: "Use keywords your audience searches for, highlight your value proposition, and include a link to your website or booking page. Update your bio seasonally for promotions. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "How long should a TikTok bio be?", a: "Keep it under 80 characters. TikTok truncates longer bios, so front load the most important information. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "Should I include a link in my bio?", a: "Yes. Include a link to your website or link tree. This is the only clickable link on your profile. It is okay to test a few versions and keep what works best." },
      { q: "Can I use emojis in my bio?", a: "Yes, but use them sparingly. A few relevant emojis can make your bio more readable and friendly. Simple requests get answered, complicated ones get ignored." },
      { q: "Should I mention my niche?", a: "Yes. Mention your niche or specialty so people know what to expect from your content. It is a simple, honest approach that keeps customers comfortable." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a TikTok bio template for my business.",
  },
  {
    slug: "youtube-channel-description-template",
    title: "YouTube Channel Description Template (Copy and Paste)",
    description: "A ready to use YouTube channel description template for businesses and creators. Copy it, add your details, and optimize your channel.",
    h1: "YouTube Channel Description Template",
    intro: "Your YouTube channel description tells viewers who you are and what you offer. This template helps you create a complete description. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Welcome to [Channel Name]! We create [type of content] about [topic]. Subscribe for [value proposition]. Visit our website at [Link] for more information. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
      {
        heading: "Example for a cooking channel",
        body: "Welcome to [Channel Name]! We share easy recipes, cooking tips, and kitchen hacks for busy home cooks. Subscribe for weekly recipes and meal ideas. Visit our website at [Link] for full recipes and meal plans. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
        bullets: [
          "Keep it under 1000 characters",
          "Include keywords people search for",
          "Add links to your website and social media",
        ],
      },
      {
        heading: "Tips for a great description",
        body: "Use keywords people search for, explain what your channel offers, and include links to your website and social media. Update your description regularly. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "How long should a YouTube channel description be?", a: "Keep it under 1000 characters. YouTube truncates longer descriptions, so front load the most important information. This works for most small businesses and is easy to personalize." },
      { q: "Should I include keywords in my description?", a: "Yes. Use keywords people search for like your niche, topics, and industry. This helps with YouTube search. You can adjust the wording to match your brand and audience." },
      { q: "Can I include links in my description?", a: "Yes. Include links to your website, social media, and other channels. You can also add links in the About section. Keeping it voluntary and pressure free protects your reputation." },
      { q: "Should I update my description regularly?", a: "Yes. Update your description when your content focus changes or when you have new links to share. Customers respond better when the ask feels personal and low effort." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a YouTube channel description template for my business.",
  },
  {
    slug: "pinterest-bio-template-for-business",
    title: "Pinterest Bio Template for Business (Copy and Paste)",
    description: "A ready to use Pinterest bio template for businesses. Copy it, add your details, and optimize your profile for followers.",
    h1: "Pinterest Bio Template for Business",
    intro: "Your Pinterest bio tells people who you are and what you pin. This template helps you create a bio that attracts the right audience. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "[What you do] | [Value proposition] | [Link to website] | [Call to action] If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "Example for a home decor brand",
        body: "Home decor inspiration & DIY ideas | Modern designs for every budget | [Link] | Follow for daily inspiration! Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
        bullets: [
          "Keep it under 500 characters",
          "Use keywords people search for",
          "Include a clear call to action",
        ],
      },
      {
        heading: "Tips for a great bio",
        body: "Use keywords your audience searches for, highlight your value proposition, and include a link to your website. Update your bio seasonally for trends. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
    ],
    faqs: [
      { q: "How long should a Pinterest bio be?", a: "Keep it under 500 characters. Pinterest truncates longer bios, so front load the most important information. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Should I include a link in my bio?", a: "Yes. Include a link to your website or link tree. This is the only clickable link on your profile. A clear link and a short message get more responses every time." },
      { q: "Can I use emojis in my bio?", a: "Yes, but use them sparingly. A few relevant emojis can make your bio more readable and friendly. It is fine to adapt the template to fit your business style." },
      { q: "Should I mention my niche?", a: "Yes. Mention your niche or specialty so people know what to expect from your pins. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a Pinterest bio template for my business.",
  },
  {
    slug: "whatsapp-welcome-message-template",
    title: "WhatsApp Welcome Message Template (Copy and Paste)",
    description: "A ready to use WhatsApp welcome message template for businesses. Copy it, personalize it, and set it as your greeting message.",
    h1: "WhatsApp Welcome Message Template",
    intro: "A good welcome message sets the tone for customer conversations. This template is warm, professional, and easy to customize. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Hi! Welcome to [Business]. Thanks for reaching out. How can we help you today? We typically respond within [timeframe]. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "Shorter version",
        body: "Hi! Thanks for contacting [Business]. How can we help? If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Keep it under 3 lines",
          "Set it as your greeting message",
          "Update it with your business hours",
        ],
      },
      {
        heading: "Tips for a great welcome message",
        body: "Keep it short, friendly, and include your business name. Set it as your greeting message in WhatsApp Business so it sends automatically. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "Should I use a welcome message on WhatsApp?", a: "Yes. A welcome message sets expectations and makes customers feel valued from the first message. Personalizing the first name makes a big difference in replies." },
      { q: "How long should a welcome message be?", a: "Keep it under 3 lines. Short messages get read and answered more often than long ones. Do not overthink the wording, just be genuine and brief." },
      { q: "Can I include my business hours?", a: "Yes. Including your hours helps customers know when to expect a response. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Should I personalize the welcome message?", a: "Yes. Include your business name and a friendly tone. Personal messages feel more genuine. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a welcome message template for my WhatsApp business.",
  },
  {
    slug: "whatsapp-away-message-template",
    title: "WhatsApp Away Message Template (Copy and Paste)",
    description: "A ready to use WhatsApp away message template for businesses. Copy it, set it as your away message, and let customers know when you are back.",
    h1: "WhatsApp Away Message Template",
    intro: "An away message keeps customers informed when you are unavailable. This template is professional and sets clear expectations. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Thanks for your message! We are currently away and will respond when we are back on [Day]. For urgent matters, please email us at [Email]. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
      {
        heading: "Shorter version",
        body: "Thanks for reaching out! We are away right now but will respond on [Day]. For urgent matters, email [Email]. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
        bullets: [
          "Set it as your away message",
          "Include when you will be back",
          "Provide an alternative contact for urgent matters",
        ],
      },
      {
        heading: "Tips for a great away message",
        body: "Include when you will be back, provide an alternative contact for urgent matters, and keep it professional. Update it regularly for holidays and vacations. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
    ],
    faqs: [
      { q: "Should I use an away message on WhatsApp?", a: "Yes. An away message sets expectations and prevents customers from feeling ignored when you are unavailable. A polite tone protects your brand and encourages honest feedback." },
      { q: "How long should an away message be?", a: "Keep it under 3 lines. Short messages get read and understood more often than long ones. Timing and a direct link matter more than perfect wording." },
      { q: "Should I include an alternative contact?", a: "Yes. For urgent matters, provide an email or phone number so customers can reach you another way. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Can I schedule my away message?", a: "Yes. WhatsApp Business lets you schedule away messages for specific times like nights and weekends. Keep it brief, friendly, and free of pressure or incentives." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an away message template for my WhatsApp business.",
  },
  {
    slug: "whatsapp-order-confirmation-template",
    title: "WhatsApp Order Confirmation Template (Copy and Paste)",
    description: "A ready to use WhatsApp order confirmation template for businesses. Copy it, personalize it, and send it after orders are placed.",
    h1: "WhatsApp Order Confirmation Template",
    intro: "Order confirmations build trust and reduce support tickets. This template confirms orders clearly and professionally. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your order from [Business]! Your order [Order Number] has been confirmed. We will notify you when it ships. Total: [Amount]. Questions? Reply here! Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "Shorter version",
        body: "Order confirmed! Hi [Name], your order [Order Number] from [Business] is confirmed. Total: [Amount]. We will update you when it ships. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
        bullets: [
          "Include order number and total",
          "Mention next steps",
          "Invite questions",
        ],
      },
      {
        heading: "Tips for a great confirmation",
        body: "Include order number, total, and next steps. Keep it clear and professional. Send it immediately after the order is placed. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
    ],
    faqs: [
      { q: "Should I send order confirmations on WhatsApp?", a: "Yes. WhatsApp confirmations get read faster than email and reduce support tickets. It is okay to test a few versions and keep what works best." },
      { q: "What should I include in an order confirmation?", a: "Include order number, items, total, and next steps. Keep it clear and professional. Simple requests get answered, complicated ones get ignored. It is a simple, honest approach that keeps customers comfortable." },
      { q: "How fast should I send confirmations?", a: "Send immediately after the order is placed. Fast confirmations build trust and reduce anxiety. This works for most small businesses and is easy to personalize." },
      { q: "Should I include a tracking link?", a: "Yes, if available. Include tracking information when the order ships so customers can follow their delivery. You can adjust the wording to match your brand and audience." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an order confirmation template for my WhatsApp business.",
  },
  {
    slug: "whatsapp-appointment-reminder-template",
    title: "WhatsApp Appointment Reminder Template (Copy and Paste)",
    description: "A ready to use WhatsApp appointment reminder template for businesses. Copy it, personalize it, and send it before appointments.",
    h1: "WhatsApp Appointment Reminder Template",
    intro: "Appointment reminders reduce no shows and improve customer experience. This template is clear, friendly, and easy to customize. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], this is a reminder about your appointment at [Business] on [Date] at [Time]. Please reply CONFIRM to confirm or let us know if you need to reschedule. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
      {
        heading: "Shorter version",
        body: "Reminder: Your appointment at [Business] is on [Date] at [Time]. Reply CONFIRM or let us know if you need to reschedule. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Send 24 to 48 hours before",
          "Include date, time, and location",
          "Ask for confirmation",
        ],
      },
      {
        heading: "Tips for a great reminder",
        body: "Send reminders 24 to 48 hours before appointments. Include date, time, location, and ask for confirmation. This reduces no shows significantly. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "Should I send appointment reminders on WhatsApp?", a: "Yes. WhatsApp reminders get read faster than email and significantly reduce no shows. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
      { q: "How far in advance should I send reminders?", a: "Send 24 to 48 hours before the appointment. This gives customers time to confirm or reschedule. Consistency matters more than fancy wording when asking for reviews." },
      { q: "Should I ask for confirmation?", a: "Yes. Asking for confirmation helps you plan and reduces no shows. A clear link and a short message get more responses every time. It is fine to adapt the template to fit your business style." },
      { q: "What if a customer does not respond?", a: "If a customer does not respond, send a follow up reminder closer to the appointment time. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an appointment reminder template for my WhatsApp business.",
  },
  {
    slug: "whatsapp-payment-reminder-template",
    title: "WhatsApp Payment Reminder Template (Copy and Paste)",
    description: "A ready to use WhatsApp payment reminder template for businesses. Copy it, personalize it, and send it to customers with outstanding invoices.",
    h1: "WhatsApp Payment Reminder Template",
    intro: "Payment reminders get invoices paid faster. This template is polite, professional, and easy to customize for any business. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], this is a friendly reminder about your outstanding invoice [Invoice Number] for [Amount]. It was due on [Date]. Please let us know if you have any questions or need to discuss payment options. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "Shorter version",
        body: "Hi [Name], friendly reminder: Invoice [Invoice Number] for [Amount] is due. Please let us know if you have questions or need help. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Keep it polite and professional",
          "Include invoice number and amount",
          "Offer to discuss payment options",
        ],
      },
      {
        heading: "Tips for a great reminder",
        body: "Keep payment reminders polite and professional. Include invoice details and offer to discuss options. Send reminders at regular intervals without being pushy. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "Should I send payment reminders on WhatsApp?", a: "Yes. WhatsApp reminders get read faster than email and help you get paid sooner. Personalizing the first name makes a big difference in replies. Do not overthink the wording, just be genuine and brief." },
      { q: "How often should I send payment reminders?", a: "Send reminders at regular intervals like weekly or bi weekly. Avoid sending too many reminders too quickly. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Should I include payment links?", a: "Yes. Include payment links or instructions to make it easy for customers to pay. It gives customers a simple way to help without feeling pressured." },
      { q: "What if a customer does not respond?", a: "If a customer does not respond, follow up with a phone call or email. Escalate to collections if needed. A polite tone protects your brand and encourages honest feedback." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a payment reminder template for my WhatsApp business.",
  },
  {
    slug: "whatsapp-thank-you-message-template",
    title: "WhatsApp Thank You Message Template (Copy and Paste)",
    description: "A ready to use WhatsApp thank you message template for businesses. Copy it, personalize it, and send it after purchases or interactions.",
    h1: "WhatsApp Thank You Message Template",
    intro: "Thank you messages build loyalty and encourage repeat business. This template is warm, genuine, and easy to customize. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you so much for your purchase from [Business]! We really appreciate your support. If you have any questions or need help, just reply here. We look forward to seeing you again! Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
      {
        heading: "Shorter version",
        body: "Thanks for your purchase, [Name]! We really appreciate your support. Questions? Just reply here! Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Send after purchases or interactions",
          "Keep it warm and genuine",
          "Invite questions or feedback",
        ],
      },
      {
        heading: "Tips for a great thank you",
        body: "Send thank you messages after purchases, appointments, or positive interactions. Keep it warm, genuine, and invite questions or feedback. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "Should I send thank you messages on WhatsApp?", a: "Yes. Thank you messages build loyalty and encourage repeat business. Timing and a direct link matter more than perfect wording. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "When should I send thank you messages?", a: "Send after purchases, appointments, or positive interactions. Timing matters for maximum impact. Keep it brief, friendly, and free of pressure or incentives. It is okay to test a few versions and keep what works best." },
      { q: "Should I include a review request?", a: "You can, but keep it separate from the thank you message. Thank them first, then ask for a review later. Simple requests get answered, complicated ones get ignored." },
      { q: "How personal should thank you messages be?", a: "As personal as possible. Include the customer's name and reference their specific purchase or interaction. It is a simple, honest approach that keeps customers comfortable." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a thank you message template for my WhatsApp business.",
  },
  {
    slug: "whatsapp-feedback-request-template",
    title: "WhatsApp Feedback Request Template (Copy and Paste)",
    description: "A ready to use WhatsApp feedback request template for businesses. Copy it, personalize it, and send it after purchases or services.",
    h1: "WhatsApp Feedback Request Template",
    intro: "Feedback helps you improve and build trust. This template asks for feedback politely and makes it easy for customers to respond. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your recent purchase from [Business]! We would love to hear about your experience. How would you rate us? Reply with a number from 1 to 5 or share your thoughts. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "Shorter version",
        body: "Hi [Name], how was your experience with [Business]? Reply with a rating from 1 to 5 or share your thoughts. We would love your feedback! If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Keep it short and easy to answer",
          "Offer a simple rating scale",
          "Invite detailed feedback",
        ],
      },
      {
        heading: "Tips for a great feedback request",
        body: "Keep feedback requests short and easy to answer. Offer a simple rating scale and invite detailed feedback. Send them after positive interactions. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "Should I ask for feedback on WhatsApp?", a: "Yes. WhatsApp feedback requests get higher response rates than email or surveys. This works for most small businesses and is easy to personalize. You can adjust the wording to match your brand and audience." },
      { q: "How do I make feedback requests easy?", a: "Offer a simple rating scale like 1 to 5 and invite detailed feedback. Keep it short and easy to answer. Keeping it voluntary and pressure free protects your reputation." },
      { q: "When should I send feedback requests?", a: "Send after purchases, appointments, or positive interactions. Timing matters for maximum response rates. Customers respond better when the ask feels personal and low effort. Consistency matters more than fancy wording when asking for reviews." },
      { q: "What if a customer leaves negative feedback?", a: "Respond promptly and professionally. Apologize for the issue and offer to resolve it privately. A clear link and a short message get more responses every time." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a feedback request template for my WhatsApp business.",
  },
  {
    slug: "whatsapp-referral-request-template",
    title: "WhatsApp Referral Request Template (Copy and Paste)",
    description: "A ready to use WhatsApp referral request template for businesses. Copy it, personalize it, and send it to happy customers.",
    h1: "WhatsApp Referral Request Template",
    intro: "Referrals are the best marketing. This template asks happy customers to refer friends and family in a natural, friendly way. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your support! If you know anyone who would love [Business], we would really appreciate a referral. Just share our number or link with them. Thank you! Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
      {
        heading: "Shorter version",
        body: "Hi [Name], thanks for your support! Know anyone who would love [Business]? Share our info with them. We appreciate it! Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Send to happy customers",
          "Make it easy to refer",
          "Thank them for their support",
        ],
      },
      {
        heading: "Tips for a great referral request",
        body: "Send referral requests to happy customers after positive interactions. Make it easy for them to refer by providing your number or link. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "Should I ask for referrals on WhatsApp?", a: "Yes. WhatsApp referral requests feel personal and get higher response rates than email. It is fine to adapt the template to fit your business style." },
      { q: "Who should I ask for referrals?", a: "Ask happy customers who have had positive experiences. They are most likely to refer friends and family. Honest, voluntary requests are always the safest approach." },
      { q: "Should I offer incentives for referrals?", a: "You can, but keep it simple. A small discount or gift card for both parties works well. Short, friendly messages get read more often than long ones." },
      { q: "How do I make referrals easy?", a: "Provide your WhatsApp number or a referral link so customers can easily share your business with friends. Personalizing the first name makes a big difference in replies." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a referral request template for my WhatsApp business.",
  },
  {
    slug: "welcome-email-template",
    title: "Welcome Email Template for Customers (Copy and Paste)",
    description: "A ready to use welcome email template for new customers. Copy it, personalize it, and send it after signups or first purchases.",
    h1: "Welcome Email Template for Customers",
    intro: "A good welcome email sets expectations and builds trust. This template welcomes new customers and shows them what to do next. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Welcome to [Business], [Name]!\n\nHi [Name],\n\nThanks for joining [Business]! We are thrilled to have you.\n\nHere is what you can expect:\n- [Benefit 1]\n- [Benefit 2]\n- [Benefit 3]\n\nIf you have any questions, just reply to this email. We are here to help!\n\nBest,\n[Your Name]\n[Business Name] Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Welcome aboard, [Name]!\n\nHi [Name], thanks for joining [Business]! We are excited to have you. If you need anything, just reply to this email.\n\nBest,\n[Your Name] Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
        bullets: [
          "Send within 24 hours of signup",
          "Include what to expect next",
          "Invite questions or replies",
        ],
      },
      {
        heading: "Tips for a great welcome email",
        body: "Send welcome emails within 24 hours of signup. Include what to expect next, key benefits, and a clear call to action. Keep it warm and personal. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
    ],
    faqs: [
      { q: "When should I send a welcome email?", a: "Within 24 hours of signup or first purchase. Fast welcome emails get higher open rates and engagement. Do not overthink the wording, just be genuine and brief." },
      { q: "What should I include in a welcome email?", a: "Include what to expect next, key benefits, and a clear call to action. Keep it warm and personal. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Should I include a discount in the welcome email?", a: "Yes, a small welcome discount can encourage first purchases. Keep it simple and time limited. It gives customers a simple way to help without feeling pressured." },
      { q: "How many welcome emails should I send?", a: "One welcome email is enough. Follow up with a nurture sequence if needed, but do not overdo it. A polite tone protects your brand and encourages honest feedback." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a welcome email template for my new customers.",
  },
  {
    slug: "follow-up-email-template",
    title: "Follow Up Email Template for Leads (Copy and Paste)",
    description: "A ready to use follow up email template for leads and prospects. Copy it, personalize it, and send it after initial contact.",
    h1: "Follow Up Email Template for Leads",
    intro: "Follow up emails keep leads warm and move them toward a decision. This template is polite, helpful, and easy to customize. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Following up on our conversation, [Name]\n\nHi [Name],\n\nI wanted to follow up on our conversation about [Topic]. I know you are busy, so I will keep this brief.\n\nIf you have any questions or would like to discuss next steps, just reply to this email. I am happy to help!\n\nBest,\n[Your Name]\n[Business Name]",
      },
      {
        heading: "Shorter version",
        body: "Subject: Quick follow up, [Name]\n\nHi [Name], just checking in about [Topic]. Let me know if you have any questions or would like to discuss next steps.\n\nBest,\n[Your Name] Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
        bullets: [
          "Send 3 to 5 days after initial contact",
          "Keep it short and personal",
          "Offer to answer questions",
        ],
      },
      {
        heading: "Tips for a great follow up",
        body: "Send follow ups 3 to 5 days after initial contact. Keep them short, personal, and focused on helping the lead. Do not be pushy or salesy. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "When should I send a follow up email?", a: "Send 3 to 5 days after initial contact. This gives leads time to think and still keeps you top of mind. Timing and a direct link matter more than perfect wording." },
      { q: "How many follow ups should I send?", a: "Send 2 to 3 follow ups maximum. After that, move on and focus on other leads. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Should I include new information in follow ups?", a: "Yes. Add a new angle, case study, or resource to make the follow up valuable. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "What if the lead does not respond?", a: "If the lead does not respond after 2 to 3 follow ups, move on. You can try again later with a different approach. It is okay to test a few versions and keep what works best." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a follow up email template for my leads.",
  },
  {
    slug: "proposal-email-template",
    title: "Proposal Email Template for Clients (Copy and Paste)",
    description: "A ready to use proposal email template for sending proposals to clients. Copy it, personalize it, and attach your proposal.",
    h1: "Proposal Email Template for Clients",
    intro: "A good proposal email gets clients to open and read your proposal. This template is professional, clear, and easy to customize. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Your proposal from [Business], [Name]\n\nHi [Name],\n\nThank you for the opportunity to work with you on [Project]. Please find attached our proposal for [Project Name].\n\nThe proposal includes [brief summary of deliverables]. I have also included pricing and timeline details.\n\nIf you have any questions or would like to discuss next steps, just reply to this email. I am happy to help!\n\nBest,\n[Your Name]\n[Business Name]",
      },
      {
        heading: "Shorter version",
        body: "Subject: Proposal for [Project], [Name]\n\nHi [Name], please find attached our proposal for [Project Name]. Let me know if you have any questions or would like to discuss next steps.\n\nBest,\n[Your Name] Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Include proposal attachment",
          "Summarize key deliverables",
          "Invite questions or discussion",
        ],
      },
      {
        heading: "Tips for a great proposal email",
        body: "Keep the email short and focused. Include a brief summary of deliverables and pricing. Attach the proposal as a PDF and invite questions. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "Should I attach the proposal or link to it?", a: "Attach the proposal as a PDF for easy access. You can also include a link to a hosted version if preferred. Simple requests get answered, complicated ones get ignored." },
      { q: "How long should a proposal email be?", a: "Keep it under 150 words. The proposal itself should contain the details, not the email. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I follow up after sending a proposal?", a: "Yes. Follow up after 3 to 5 days if you have not heard back. Keep the follow up short and helpful. This works for most small businesses and is easy to personalize." },
      { q: "What if the client asks for changes?", a: "Be flexible and willing to discuss changes. Offer to revise the proposal based on their feedback. You can adjust the wording to match your brand and audience." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a proposal email template for my clients.",
  },
  {
    slug: "invoice-email-template",
    title: "Invoice Email Template for Clients (Copy and Paste)",
    description: "A ready to use invoice email template for sending invoices to clients. Copy it, personalize it, and attach your invoice.",
    h1: "Invoice Email Template for Clients",
    intro: "A good invoice email gets clients to pay on time. This template is professional, clear, and includes payment details. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Invoice [Invoice Number] from [Business]\n\nHi [Name],\n\nPlease find attached invoice [Invoice Number] for [Amount]. It is due on [Due Date].\n\nPayment can be made via [Payment Methods]. If you have any questions or need to discuss payment options, just reply to this email.\n\nThank you for your business!\n\nBest,\n[Your Name]\n[Business Name] Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Invoice [Invoice Number]\n\nHi [Name], please find attached invoice [Invoice Number] for [Amount], due [Due Date]. Payment can be made via [Payment Methods]. Questions? Reply here.\n\nBest,\n[Your Name] Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Include invoice number and amount",
          "Mention due date and payment methods",
          "Invite questions or discussion",
        ],
      },
      {
        heading: "Tips for a great invoice email",
        body: "Keep the email short and professional. Include invoice number, amount, due date, and payment methods. Attach the invoice as a PDF. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
    ],
    faqs: [
      { q: "Should I attach the invoice or link to it?", a: "Attach the invoice as a PDF for easy access. You can also include a link to a hosted version if preferred. Keeping it voluntary and pressure free protects your reputation." },
      { q: "How long should an invoice email be?", a: "Keep it under 100 words. The invoice itself should contain the details, not the email. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I follow up on unpaid invoices?", a: "Yes. Follow up before the due date and after if unpaid. Keep follow ups polite and professional. Consistency matters more than fancy wording when asking for reviews." },
      { q: "What if a client disputes the invoice?", a: "Be flexible and willing to discuss. Offer to review the invoice together and resolve any issues. A clear link and a short message get more responses every time." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an invoice email template for my clients.",
  },
  {
    slug: "win-back-email-template",
    title: "Win Back Email Template for Inactive Customers (Copy and Paste)",
    description: "A ready to use win back email template for customers who have not purchased in a while. Copy it, personalize it, and re engage them.",
    h1: "Win Back Email Template for Inactive Customers",
    intro: "Win back emails re engage customers who have gone quiet. This template is warm, personal, and offers a reason to return. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Subject: We miss you, [Name]!\n\nHi [Name],\n\nWe noticed you have not visited [Business] in a while and we miss you! We have some exciting updates and would love to have you back.\n\nAs a thank you for being a valued customer, here is [Offer or Incentive].\n\nWe hope to see you soon!\n\nBest,\n[Your Name]\n[Business Name]",
      },
      {
        heading: "Shorter version",
        body: "Subject: We miss you, [Name]!\n\nHi [Name], we miss you at [Business]! We have some exciting updates and would love to have you back. Here is [Offer or Incentive] as a thank you.\n\nBest,\n[Your Name] Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Send to customers inactive for 60 to 90 days",
          "Offer a small incentive or update",
          "Keep it warm and personal",
        ],
      },
      {
        heading: "Tips for a great win back email",
        body: "Send win back emails to customers inactive for 60 to 90 days. Offer a small incentive or share exciting updates. Keep it warm and personal. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "When should I send win back emails?", a: "Send to customers inactive for 60 to 90 days. This is long enough to be a win back but short enough to still be relevant." },
      { q: "Should I offer an incentive in win back emails?", a: "Yes, a small incentive like a discount or free shipping can encourage customers to return. It is fine to adapt the template to fit your business style." },
      { q: "How many win back emails should I send?", a: "Send 2 to 3 win back emails maximum. After that, move on and focus on other customers. Honest, voluntary requests are always the safest approach." },
      { q: "What if a customer does not respond?", a: "If a customer does not respond after 2 to 3 win back emails, move on. You can try again later with a different approach. Short, friendly messages get read more often than long ones." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a win back email template for my inactive customers.",
  },
  {
    slug: "nurture-email-template",
    title: "Nurture Email Template for Leads (Copy and Paste)",
    description: "A ready to use nurture email template for leads who are not ready to buy. Copy it, personalize it, and keep them engaged.",
    h1: "Nurture Email Template for Leads",
    intro: "Nurture emails keep leads engaged until they are ready to buy. This template provides value and builds trust over time. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Subject: [Value Proposition], [Name]\n\nHi [Name],\n\nI hope you are doing well! I wanted to share some helpful resources about [Topic] that might interest you.\n\n[Resource 1]\n[Resource 2]\n\nIf you have any questions or would like to discuss how [Business] can help, just reply to this email.\n\nBest,\n[Your Name]\n[Business Name] If you use this often, save it as a template in your messaging tool.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Helpful resources for you, [Name]\n\nHi [Name], I wanted to share some helpful resources about [Topic] that might interest you. Let me know if you have any questions!\n\nBest,\n[Your Name] Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
        bullets: [
          "Send regularly to keep leads engaged",
          "Provide value, not just sales pitches",
          "Invite questions or discussion",
        ],
      },
      {
        heading: "Tips for a great nurture email",
        body: "Send nurture emails regularly to keep leads engaged. Provide value through resources, tips, and insights. Do not be too salesy or pushy. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "How often should I send nurture emails?", a: "Send nurture emails weekly or bi weekly. Consistency is key to keeping leads engaged. Personalizing the first name makes a big difference in replies. Do not overthink the wording, just be genuine and brief." },
      { q: "What should I include in nurture emails?", a: "Include valuable resources, tips, insights, and case studies. Provide value, not just sales pitches. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "Should I include a call to action?", a: "Yes, but keep it soft. Invite questions or discussion rather than pushing for a sale. It gives customers a simple way to help without feeling pressured." },
      { q: "How long should I nurture leads?", a: "Nurture leads until they are ready to buy or unsubscribe. There is no set timeframe, but consistency is key. A polite tone protects your brand and encourages honest feedback." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a nurture email template for my leads.",
  },
  {
    slug: "testimonial-request-email-template",
    title: "Testimonial Request Email Template (Copy and Paste)",
    description: "A ready to use testimonial request email template for happy customers. Copy it, personalize it, and ask for a testimonial.",
    h1: "Testimonial Request Email Template",
    intro: "Testimonials are powerful social proof. This template asks happy customers for testimonials in a polite, professional way. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Would you share your experience, [Name]?\n\nHi [Name],\n\nThank you for being a valued customer of [Business]! We would love to hear about your experience.\n\nWould you be willing to share a testimonial? You can reply to this email with your thoughts, or we can set up a short call if you prefer.\n\nWe really appreciate your support!\n\nBest,\n[Your Name]\n[Business Name]",
      },
      {
        heading: "Shorter version",
        body: "Subject: Share your experience, [Name]\n\nHi [Name], would you be willing to share a testimonial about your experience with [Business]? You can reply to this email or we can set up a short call.\n\nBest,\n[Your Name] Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Send to happy customers",
          "Offer multiple ways to share",
          "Keep it polite and professional",
        ],
      },
      {
        heading: "Tips for a great testimonial request",
        body: "Send testimonial requests to happy customers who have had positive experiences. Offer multiple ways to share and keep it polite and professional. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "Who should I ask for testimonials?", a: "Ask happy customers who have had positive experiences. They are most likely to share detailed testimonials. Timing and a direct link matter more than perfect wording." },
      { q: "Should I offer incentives for testimonials?", a: "No. Never offer incentives for testimonials. Keep it honest and voluntary. Customers appreciate businesses that ask respectfully and mean it. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "How do I make testimonial requests easy?", a: "Offer multiple ways to share like replying to the email or a short call. Provide questions to guide their response. It is okay to test a few versions and keep what works best." },
      { q: "What if a customer is not comfortable sharing?", a: "Respect their decision and do not push. You can always ask other customers who are more willing to share. Simple requests get answered, complicated ones get ignored." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a testimonial request email template for my happy customers.",
  },
  {
    slug: "referral-request-email-template",
    title: "Referral Request Email Template (Copy and Paste)",
    description: "A ready to use referral request email template for happy customers. Copy it, personalize it, and ask for referrals.",
    h1: "Referral Request Email Template",
    intro: "Referrals are the best marketing. This template asks happy customers to refer friends and family in a natural, friendly way. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Know anyone who would love [Business], [Name]?\n\nHi [Name],\n\nThank you for your support! If you know anyone who would love [Business], we would really appreciate a referral.\n\nJust share our information with them or forward this email. We would be grateful for your help!\n\nBest,\n[Your Name]\n[Business Name] Personalize the first line with the customer name or order details when possible.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Know anyone who would love [Business]?\n\nHi [Name], thanks for your support! Know anyone who would love [Business]? Share our info with them. We appreciate it!\n\nBest,\n[Your Name] Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
        bullets: [
          "Send to happy customers",
          "Make it easy to refer",
          "Thank them for their support",
        ],
      },
      {
        heading: "Tips for a great referral request",
        body: "Send referral requests to happy customers after positive interactions. Make it easy for them to refer by providing your contact information or a referral link. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
    ],
    faqs: [
      { q: "Who should I ask for referrals?", a: "Ask happy customers who have had positive experiences. They are most likely to refer friends and family. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I offer incentives for referrals?", a: "You can, but keep it simple. A small discount or gift card for both parties works well. This works for most small businesses and is easy to personalize." },
      { q: "How do I make referrals easy?", a: "Provide your contact information or a referral link so customers can easily share your business with friends. You can adjust the wording to match your brand and audience." },
      { q: "How often should I ask for referrals?", a: "Ask for referrals after positive interactions or milestones. Do not ask too often or it will feel pushy. Keeping it voluntary and pressure free protects your reputation." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a referral request email template for my happy customers.",
  },
  {
    slug: "cold-outreach-email-template",
    title: "Cold Outreach Email Template for Prospects (Copy and Paste)",
    description: "A ready to use cold outreach email template for reaching out to prospects. Copy it, personalize it, and start conversations.",
    h1: "Cold Outreach Email Template for Prospects",
    intro: "Cold outreach emails start conversations with prospects. This template is personalized, valuable, and easy to customize. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Quick question about [Company], [Name]\n\nHi [Name],\n\nI noticed [Company] is [relevant detail about company]. I wanted to reach out because [Business] helps [target audience] [value proposition].\n\nWould you be open to a quick chat to see if this might be helpful?\n\nBest,\n[Your Name]\n[Business Name] Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Quick question, [Name]\n\nHi [Name], I noticed [Company] is [relevant detail]. [Business] helps [target audience] [value proposition]. Would you be open to a quick chat?\n\nBest,\n[Your Name] Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
        bullets: [
          "Personalize with company details",
          "Keep it short and relevant",
          "Ask for a quick chat",
        ],
      },
      {
        heading: "Tips for a great cold email",
        body: "Personalize each email with company details and relevant pain points. Keep it short, valuable, and focused on the prospect's needs. Ask for a quick chat, not a sale. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
    ],
    faqs: [
      { q: "How do I personalize cold outreach emails?", a: "Research the prospect's company and mention something specific. Personalization dramatically improves response rates. Customers respond better when the ask feels personal and low effort. Consistency matters more than fancy wording when asking for reviews." },
      { q: "How long should a cold email be?", a: "Keep it under 100 words. Short, relevant emails get better response rates than long ones. A clear link and a short message get more responses every time." },
      { q: "What should I ask for in a cold email?", a: "Ask for a quick chat or call, not a sale. Lower commitment gets better response rates. It is fine to adapt the template to fit your business style." },
      { q: "How many cold emails should I send?", a: "Send 10 to 20 personalized cold emails per day. Quality over quantity gets better results. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a cold outreach email template for my prospects.",
  },
  {
    slug: "sales-follow-up-email-template",
    title: "Sales Follow Up Email Template (Copy and Paste)",
    description: "A ready to use sales follow up email template for prospects who have not responded. Copy it, personalize it, and move deals forward.",
    h1: "Sales Follow Up Email Template",
    intro: "Sales follow ups keep deals moving. This template is helpful, not pushy, and gives prospects a reason to respond. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Following up on [Project], [Name]\n\nHi [Name],\n\nI wanted to follow up on our conversation about [Project]. I know you are busy, so I will keep this brief.\n\nIf you have any questions or would like to discuss next steps, just reply to this email. I am happy to help!\n\nBest,\n[Your Name]\n[Business Name]",
      },
      {
        heading: "Shorter version",
        body: "Subject: Quick follow up, [Name]\n\nHi [Name], just checking in about [Project]. Let me know if you have any questions or would like to discuss next steps.\n\nBest,\n[Your Name] Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Send 3 to 5 days after initial contact",
          "Keep it short and personal",
          "Offer to answer questions",
        ],
      },
      {
        heading: "Tips for a great sales follow up",
        body: "Send follow ups 3 to 5 days after initial contact. Keep them short, personal, and focused on helping the prospect. Do not be pushy or salesy. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
    ],
    faqs: [
      { q: "When should I send a sales follow up?", a: "Send 3 to 5 days after initial contact. This gives prospects time to think and still keeps you top of mind. Personalizing the first name makes a big difference in replies." },
      { q: "How many follow ups should I send?", a: "Send 2 to 3 follow ups maximum. After that, move on and focus on other prospects. Do not overthink the wording, just be genuine and brief." },
      { q: "Should I include new information in follow ups?", a: "Yes. Add a new angle, case study, or resource to make the follow up valuable. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What if the prospect does not respond?", a: "If the prospect does not respond after 2 to 3 follow ups, move on. You can try again later with a different approach. It gives customers a simple way to help without feeling pressured." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a sales follow up email template for my prospects.",
  },
  {
    slug: "objection-handling-script-template",
    title: "Objection Handling Script Template (Copy and Paste)",
    description: "A ready to use objection handling script template for sales conversations. Copy it, practice it, and handle common objections.",
    h1: "Objection Handling Script Template",
    intro: "Objections are normal in sales. This script helps you handle common objections professionally and move deals forward. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "Common objections and responses",
        body: "Objection: \"It's too expensive.\"\nResponse: \"I understand budget is important. Let me show you the ROI and how [Product] can save you money in the long run.\"\n\nObjection: \"I need to think about it.\"\nResponse: \"Of course, take your time. Is there anything specific I can clarify or any questions I can answer?\"\n\nObjection: \"We're already using a competitor.\"\nResponse: \"That's great! Many of our customers switched from [Competitor] because [unique value]. Would you be open to a quick comparison?\"",
      },
      {
        heading: "Tips for handling objections",
        body: "Listen actively, acknowledge the objection, and respond with empathy. Focus on the prospect's needs, not your product. Ask questions to understand their concerns. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Listen actively before responding",
          "Acknowledge the objection with empathy",
          "Ask questions to understand concerns",
        ],
      },
      {
        heading: "Practice makes perfect",
        body: "Practice objection handling scripts until they feel natural. Role play with colleagues or use a script as a guide, not a crutch. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "What are the most common sales objections?", a: "Common objections include price, timing, competition, and need. Prepare responses for each. A polite tone protects your brand and encourages honest feedback. Timing and a direct link matter more than perfect wording." },
      { q: "How do I handle price objections?", a: "Focus on value and ROI, not just price. Show how your product saves money or makes money in the long run. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "Should I argue with objections?", a: "No. Never argue with objections. Acknowledge them and respond with empathy and solutions. Keep it brief, friendly, and free of pressure or incentives. It is okay to test a few versions and keep what works best." },
      { q: "How do I know when to walk away?", a: "If a prospect is not a good fit or is not interested, respect their decision and move on. Focus on qualified leads. Simple requests get answered, complicated ones get ignored." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an objection handling script template for my sales team.",
  },
  {
    slug: "closing-script-template",
    title: "Closing Script Template for Sales (Copy and Paste)",
    description: "A ready to use closing script template for sales conversations. Copy it, practice it, and close more deals confidently.",
    h1: "Closing Script Template for Sales",
    intro: "Closing scripts help you ask for the sale confidently. This template guides you through the closing process naturally. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "Based on our conversation, it sounds like [Product] is a great fit for [Company]. The next step would be to [action]. Would you like to move forward with [Product]?\n\nIf they say yes: \"Great! Let me send you the contract and we can get started.\"\n\nIf they hesitate: \"I understand. Is there anything else I can clarify or any questions I can answer?\"",
      },
      {
        heading: "Tips for closing",
        body: "Ask for the sale confidently but not pushy. Focus on the prospect's needs and how your product solves them. Be ready to handle objections. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Ask for the sale confidently",
          "Focus on the prospect's needs",
          "Be ready to handle objections",
        ],
      },
      {
        heading: "Follow up after closing",
        body: "After closing, send a confirmation email with next steps and timelines. Keep the momentum going and ensure a smooth onboarding process. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "When should I ask for the sale?", a: "Ask for the sale after you have addressed all objections and the prospect is ready. Timing is key. It is a simple, honest approach that keeps customers comfortable." },
      { q: "How do I handle hesitation?", a: "If a prospect hesitates, ask what concerns they have and address them. Offer to provide more information or a trial. This works for most small businesses and is easy to personalize." },
      { q: "Should I use a closing script?", a: "Yes, but use it as a guide, not a crutch. Adapt it to the conversation and prospect's needs. You can adjust the wording to match your brand and audience." },
      { q: "What if the prospect says no?", a: "If a prospect says no, respect their decision and ask if there is anything you can do to help in the future. Keep the door open." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a closing script template for my sales team.",
  },
  {
    slug: "upsell-message-template",
    title: "Upsell Message Template for Customers (Copy and Paste)",
    description: "A ready to use upsell message template for offering customers additional products or services. Copy it, personalize it, and increase revenue.",
    h1: "Upsell Message Template for Customers",
    intro: "Upsells increase revenue and customer value. This template offers additional products or services in a helpful, non pushy way. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your purchase of [Product]! I noticed you might also be interested in [Related Product]. It would complement your [Product] perfectly. Would you like to learn more? Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "Shorter version",
        body: "Hi [Name], thanks for buying [Product]! You might also like [Related Product]. It would complement your purchase perfectly. Interested? If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
        bullets: [
          "Send after purchases or positive interactions",
          "Offer relevant complementary products",
          "Keep it helpful, not pushy",
        ],
      },
      {
        heading: "Tips for a great upsell",
        body: "Offer relevant complementary products that enhance the customer's purchase. Keep it helpful, not pushy. Time the offer after a positive interaction. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp.",
      },
    ],
    faqs: [
      { q: "When should I send upsell messages?", a: "Send after purchases or positive interactions. Customers are most receptive when they are happy with their experience. Keeping it voluntary and pressure free protects your reputation." },
      { q: "What products should I upsell?", a: "Offer relevant complementary products that enhance the customer's purchase. Avoid irrelevant or unrelated offers. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I offer discounts for upsells?", a: "You can, but keep it simple. A small discount or bundle offer can encourage upsells. Consistency matters more than fancy wording when asking for reviews." },
      { q: "How often should I send upsell messages?", a: "Send upsell messages after purchases or positive interactions. Do not send too often or it will feel pushy. A clear link and a short message get more responses every time." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an upsell message template for my customers.",
  },
  {
    slug: "cross-sell-message-template",
    title: "Cross Sell Message Template for Customers (Copy and Paste)",
    description: "A ready to use cross sell message template for offering customers related products. Copy it, personalize it, and increase sales.",
    h1: "Cross Sell Message Template for Customers",
    intro: "Cross sells offer related products that customers might also need. This template is helpful, relevant, and easy to customize. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Hi [Name], thank you for your purchase of [Product]! I noticed you might also need [Related Product]. Many customers who buy [Product] also purchase [Related Product]. Would you like to add it to your order? Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "Shorter version",
        body: "Hi [Name], thanks for buying [Product]! Many customers also purchase [Related Product]. Would you like to add it? Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
        bullets: [
          "Send after purchases or positive interactions",
          "Offer relevant related products",
          "Keep it helpful, not pushy",
        ],
      },
      {
        heading: "Tips for a great cross sell",
        body: "Offer relevant related products that customers might also need. Keep it helpful, not pushy. Time the offer after a positive interaction. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "When should I send cross sell messages?", a: "Send after purchases or positive interactions. Customers are most receptive when they are happy with their experience. It is fine to adapt the template to fit your business style." },
      { q: "What products should I cross sell?", a: "Offer relevant related products that customers might also need. Avoid irrelevant or unrelated offers. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
      { q: "Should I offer discounts for cross sells?", a: "You can, but keep it simple. A small discount or bundle offer can encourage cross sells. Personalizing the first name makes a big difference in replies." },
      { q: "How often should I send cross sell messages?", a: "Send cross sell messages after purchases or positive interactions. Do not send too often or it will feel pushy. Do not overthink the wording, just be genuine and brief." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a cross sell message template for my customers.",
  },
  {
    slug: "customer-service-greeting-template",
    title: "Customer Service Greeting Template (Copy and Paste)",
    description: "A ready to use customer service greeting template for businesses. Copy it, personalize it, and use it to greet customers professionally.",
    h1: "Customer Service Greeting Template",
    intro: "A good greeting sets the tone for customer interactions. This template is warm, professional, and easy to customize for any channel. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Hello! Thank you for contacting [Business]. My name is [Your Name] and I am here to help. How can I assist you today? Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
      {
        heading: "Shorter version",
        body: "Hi there! Thanks for reaching out to [Business]. How can I help you today? Swap the bracketed placeholders for your business name, link, and details before sending. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Use for chat, email, or phone",
          "Include your name and business name",
          "Ask how you can help",
        ],
      },
      {
        heading: "Tips for a great greeting",
        body: "Keep greetings warm, professional, and concise. Include your name and business name. Ask how you can help to move the conversation forward. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "Should I use a greeting script for customer service?", a: "Yes. A greeting script ensures consistency and professionalism across all customer interactions. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "How long should a customer service greeting be?", a: "Keep it under 3 sentences. Short greetings get read and answered more often than long ones. It gives customers a simple way to help without feeling pressured." },
      { q: "Should I include my name in the greeting?", a: "Yes. Including your name makes the interaction feel more personal and professional. A polite tone protects your brand and encourages honest feedback. Timing and a direct link matter more than perfect wording." },
      { q: "Can I use the same greeting for all channels?", a: "Yes, but adapt it slightly for different channels. Chat greetings can be shorter than email greetings. Customers appreciate businesses that ask respectfully and mean it." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a customer service greeting template for my business.",
  },
  {
    slug: "apology-email-template",
    title: "Apology Email Template for Customer Service (Copy and Paste)",
    description: "A ready to use apology email template for customer service. Copy it, personalize it, and apologize sincerely for mistakes or issues.",
    h1: "Apology Email Template for Customer Service",
    intro: "Apology emails show customers you care and take responsibility. This template is sincere, professional, and offers a solution. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Our sincere apologies, [Name]\n\nHi [Name],\n\nWe are truly sorry for [issue]. This was not the experience we want you to have and we take full responsibility.\n\nWe have [action taken to fix]. We would also like to offer [compensation or solution].\n\nPlease let us know if there is anything else we can do to make this right.\n\nBest,\n[Your Name]\n[Business Name]",
      },
      {
        heading: "Shorter version",
        body: "Subject: Our apologies, [Name]\n\nHi [Name], we are truly sorry for [issue]. We have [action taken] and would like to offer [solution]. Please let us know if there is anything else we can do.\n\nBest,\n[Your Name] Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Apologize sincerely without excuses",
          "Explain what you are doing to fix it",
          "Offer a concrete solution",
        ],
      },
      {
        heading: "Tips for a great apology email",
        body: "Apologize sincerely without excuses. Explain what you are doing to fix the issue and offer a concrete solution. Follow up to ensure the customer is satisfied. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
    ],
    faqs: [
      { q: "When should I send an apology email?", a: "Send an apology email as soon as you become aware of the issue. Fast responses show you care and take responsibility. Keep it brief, friendly, and free of pressure or incentives." },
      { q: "Should I offer compensation in apology emails?", a: "Yes, if appropriate. A refund, discount, or free service can help make things right. It is okay to test a few versions and keep what works best." },
      { q: "How do I apologize without admitting fault?", a: "Apologize for the experience without admitting legal fault. Say you are sorry the customer had a bad experience and you want to make it right." },
      { q: "Should I follow up after an apology?", a: "Yes. Follow up to ensure the customer is satisfied and the issue is resolved. This shows you care about their experience. Simple requests get answered, complicated ones get ignored." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an apology email template for my customer service team.",
  },
  {
    slug: "escalation-email-template",
    title: "Escalation Email Template for Customer Service (Copy and Paste)",
    description: "A ready to use escalation email template for customer service issues. Copy it, personalize it, and escalate issues to the right team.",
    h1: "Escalation Email Template for Customer Service",
    intro: "Escalation emails route complex issues to the right team. This template is clear, professional, and includes all necessary details. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Escalation: [Issue] for [Customer Name]\n\nHi [Team/Manager],\n\nI am escalating the following issue for [Customer Name]:\n\nIssue: [Description]\nCustomer: [Name, Contact Info]\nAccount: [Account Details]\nPrevious Actions: [What has been tried]\n\nPlease advise on next steps. I have tried [actions taken] but need assistance resolving this.\n\nBest,\n[Your Name]\n[Business Name] Always proofread for typos and make sure the link works before sending.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Escalation: [Issue]\n\nHi [Team], escalating issue for [Customer Name]: [Description]. Previous actions: [What has been tried]. Please advise on next steps.\n\nBest,\n[Your Name] Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Include all relevant details",
          "Mention previous actions taken",
          "Ask for next steps",
        ],
      },
      {
        heading: "Tips for a great escalation email",
        body: "Include all relevant details like customer info, issue description, and previous actions. Be clear about what you need and ask for next steps. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
      },
    ],
    faqs: [
      { q: "When should I escalate a customer issue?", a: "Escalate when you cannot resolve the issue yourself or when it requires specialized knowledge or authority. It is a simple, honest approach that keeps customers comfortable." },
      { q: "What should I include in an escalation email?", a: "Include customer info, issue description, previous actions, and what you need. Be clear and concise. This works for most small businesses and is easy to personalize." },
      { q: "Who should I escalate to?", a: "Escalate to the appropriate team or manager based on the issue type. Check your escalation procedures. You can adjust the wording to match your brand and audience." },
      { q: "How do I follow up on escalations?", a: "Follow up with the customer and the team to ensure the issue is resolved. Keep everyone informed. Keeping it voluntary and pressure free protects your reputation." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an escalation email template for my customer service team.",
  },
  {
    slug: "feedback-survey-invitation-template",
    title: "Feedback Survey Invitation Template (Copy and Paste)",
    description: "A ready to use feedback survey invitation template for customers. Copy it, personalize it, and invite customers to share feedback.",
    h1: "Feedback Survey Invitation Template",
    intro: "Feedback surveys help you improve and understand customers. This template invites customers to share feedback in a friendly way. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "Subject: We would love your feedback, [Name]\n\nHi [Name],\n\nThank you for being a customer of [Business]! We would love to hear about your experience.\n\nPlease take a few minutes to complete our short survey: [Survey Link]\n\nYour feedback helps us improve and serve you better. Thank you for your time!\n\nBest,\n[Your Name]\n[Business Name] Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Quick feedback request, [Name]\n\nHi [Name], we would love your feedback on your experience with [Business]. Please take a few minutes to complete our survey: [Survey Link]. Thank you!\n\nBest,\n[Your Name] Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
        bullets: [
          "Keep it short and friendly",
          "Include survey link",
          "Explain why feedback matters",
        ],
      },
      {
        heading: "Tips for a great survey invitation",
        body: "Keep survey invitations short and friendly. Explain why feedback matters and how it helps. Include a clear link to the survey. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
      },
    ],
    faqs: [
      { q: "How long should a feedback survey be?", a: "Keep surveys under 5 minutes. Shorter surveys get higher completion rates. Customers respond better when the ask feels personal and low effort. Consistency matters more than fancy wording when asking for reviews." },
      { q: "When should I send survey invitations?", a: "Send after purchases, appointments, or positive interactions. Timing matters for response rates. A clear link and a short message get more responses every time. It is fine to adapt the template to fit your business style." },
      { q: "Should I offer incentives for surveys?", a: "You can, but keep it simple. A small discount or entry into a drawing can encourage participation. Honest, voluntary requests are always the safest approach." },
      { q: "How do I improve survey response rates?", a: "Keep surveys short, make them mobile friendly, and send reminders. Personalization also helps. Short, friendly messages get read more often than long ones. Personalizing the first name makes a big difference in replies." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a feedback survey invitation template for my customers.",
  },
  {
    slug: "invoice-template-text",
    title: "Invoice Template Text for Small Business (Copy and Paste)",
    description: "A ready to use invoice template text for small businesses. Copy it, customize it, and use it to create professional invoices.",
    h1: "Invoice Template Text for Small Business",
    intro: "A good invoice template saves time and looks professional. This template includes all necessary fields and is easy to customize. Keep your review link or contact details ready so customers can respond in one step.",
    sections: [
      {
        heading: "The template",
        body: "INVOICE\n\n[Business Name]\n[Address]\n[Phone]\n[Email]\n\nInvoice Number: [Number]\nDate: [Date]\nDue Date: [Due Date]\n\nBill To:\n[Customer Name]\n[Address]\n\nDescription | Quantity | Rate | Amount\n[Item 1] | [Qty] | [Rate] | [Amount]\n[Item 2] | [Qty] | [Rate] | [Amount]\n\nSubtotal: [Amount]\nTax: [Amount]\nTotal: [Amount]\n\nPayment Terms: [Terms]\nPayment Methods: [Methods]\n\nThank you for your business! Follow up once if there is no reply, then stop to avoid seeming pushy.",
      },
      {
        heading: "Shorter version",
        body: "INVOICE\n\n[Business Name]\n[Address]\n[Phone]\n[Email]\n\nInvoice: [Number]\nDate: [Date]\nDue: [Due Date]\n\nBill To: [Customer Name]\n[Address]\n\n[Item] | [Qty] | [Rate] | [Amount]\n\nTotal: [Amount]\n\nPayment Terms: [Terms]\nPayment Methods: [Methods]\n\nThank you! Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
        bullets: [
          "Include all necessary fields",
          "Keep it clean and professional",
          "Customize with your branding",
        ],
      },
      {
        heading: "Tips for a great invoice",
        body: "Include all necessary fields like invoice number, dates, customer info, items, and payment terms. Keep it clean and professional with your branding. Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
      },
    ],
    faqs: [
      { q: "What should I include in an invoice?", a: "Include invoice number, dates, customer info, items, quantities, rates, amounts, tax, total, and payment terms. Do not overthink the wording, just be genuine and brief." },
      { q: "Should I include my logo on invoices?", a: "Yes. Including your logo makes invoices look professional and reinforces your brand. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "How do I make invoices look professional?", a: "Use a clean template, include all necessary fields, and add your branding. Consistency is key. It gives customers a simple way to help without feeling pressured." },
      { q: "Should I include payment terms on invoices?", a: "Yes. Payment terms like Net 30 or due on receipt help customers understand when payment is due. A polite tone protects your brand and encourages honest feedback." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an invoice template for my small business.",
  },
  {
    slug: "receipt-message-template",
    title: "Receipt Message Template for Businesses (Copy and Paste)",
    description: "A ready to use receipt message template for businesses. Copy it, personalize it, and include it on receipts or in follow up messages.",
    h1: "Receipt Message Template for Businesses",
    intro: "Receipt messages build loyalty and encourage repeat business. This template thanks customers and invites them back. Adjust the wording to match your brand voice before you send it out to customers.",
    sections: [
      {
        heading: "The template",
        body: "Thank you for your purchase from [Business]! We hope you love your [Product]. If you have any questions or need help, please contact us at [Contact Info]. We look forward to seeing you again! Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
      {
        heading: "Shorter version",
        body: "Thanks for shopping with [Business]! We hope you love your purchase. Questions? Contact us at [Contact Info]. See you again! Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
        bullets: [
          "Thank customers for their purchase",
          "Include contact information",
          "Invite them back",
        ],
      },
      {
        heading: "Tips for a great receipt message",
        body: "Keep receipt messages short, warm, and professional. Thank customers for their purchase and invite them back. Include contact information for questions. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
    ],
    faqs: [
      { q: "Should I include a message on receipts?", a: "Yes. Receipt messages build loyalty and encourage repeat business. Timing and a direct link matter more than perfect wording. Customers appreciate businesses that ask respectfully and mean it." },
      { q: "How long should a receipt message be?", a: "Keep it under 3 sentences. Short messages get read and remembered more often. Keep it brief, friendly, and free of pressure or incentives. It is okay to test a few versions and keep what works best." },
      { q: "Should I include contact information?", a: "Yes. Include contact information so customers can reach you with questions or feedback. Simple requests get answered, complicated ones get ignored. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Can I include a review request on receipts?", a: "Yes, but keep it separate from the thank you message. Thank them first, then ask for a review later. This works for most small businesses and is easy to personalize." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a receipt message template for my business.",
  },
  {
    slug: "quote-template-message",
    title: "Quote Template Message for Businesses (Copy and Paste)",
    description: "A ready to use quote template message for businesses. Copy it, personalize it, and send it with your quotes or estimates.",
    h1: "Quote Template Message for Businesses",
    intro: "Quote messages accompany your quotes and estimates. This template is professional, clear, and invites questions or discussion. This version keeps the ask polite, brief, and easy for customers to say yes to.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Your quote from [Business], [Name]\n\nHi [Name],\n\nPlease find attached your quote for [Project]. The quote includes [brief summary of deliverables] and is valid until [Date].\n\nIf you have any questions or would like to discuss next steps, just reply to this email. I am happy to help!\n\nBest,\n[Your Name]\n[Business Name] Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Your quote, [Name]\n\nHi [Name], please find attached your quote for [Project]. It is valid until [Date]. Questions? Just reply here.\n\nBest,\n[Your Name] Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
        bullets: [
          "Include quote attachment",
          "Mention validity date",
          "Invite questions or discussion",
        ],
      },
      {
        heading: "Tips for a great quote message",
        body: "Keep quote messages short and professional. Include quote details, validity date, and invite questions. Attach the quote as a PDF. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
    ],
    faqs: [
      { q: "Should I attach the quote or link to it?", a: "Attach the quote as a PDF for easy access. You can also include a link to a hosted version if preferred. You can adjust the wording to match your brand and audience." },
      { q: "How long should a quote message be?", a: "Keep it under 100 words. The quote itself should contain the details, not the message. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
      { q: "Should I follow up on quotes?", a: "Yes. Follow up after 3 to 5 days if you have not heard back. Keep the follow up short and helpful. Consistency matters more than fancy wording when asking for reviews." },
      { q: "What if a client asks for changes?", a: "Be flexible and willing to discuss changes. Offer to revise the quote based on their feedback. A clear link and a short message get more responses every time." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a quote message template for my business.",
  },
  {
    slug: "estimate-template-message",
    title: "Estimate Template Message for Businesses (Copy and Paste)",
    description: "A ready to use estimate template message for businesses. Copy it, personalize it, and send it with your estimates or proposals.",
    h1: "Estimate Template Message for Businesses",
    intro: "Estimate messages accompany your estimates and proposals. This template is professional, clear, and invites questions or discussion. Send it within a day or two of the interaction for the best response rate.",
    sections: [
      {
        heading: "The template",
        body: "Subject: Your estimate from [Business], [Name]\n\nHi [Name],\n\nPlease find attached your estimate for [Project]. The estimate includes [brief summary of deliverables] and is valid until [Date].\n\nIf you have any questions or would like to discuss next steps, just reply to this email. I am happy to help!\n\nBest,\n[Your Name]\n[Business Name] Keep it short enough to read on a phone without losing the customer attention.",
      },
      {
        heading: "Shorter version",
        body: "Subject: Your estimate, [Name]\n\nHi [Name], please find attached your estimate for [Project]. It is valid until [Date]. Questions? Just reply here.\n\nBest,\n[Your Name] If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Include estimate attachment",
          "Mention validity date",
          "Invite questions or discussion",
        ],
      },
      {
        heading: "Tips for a great estimate message",
        body: "Keep estimate messages short and professional. Include estimate details, validity date, and invite questions. Attach the estimate as a PDF. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "Should I attach the estimate or link to it?", a: "Attach the estimate as a PDF for easy access. You can also include a link to a hosted version if preferred. It is fine to adapt the template to fit your business style." },
      { q: "How long should an estimate message be?", a: "Keep it under 100 words. The estimate itself should contain the details, not the message. Honest, voluntary requests are always the safest approach. Short, friendly messages get read more often than long ones." },
      { q: "Should I follow up on estimates?", a: "Yes. Follow up after 3 to 5 days if you have not heard back. Keep the follow up short and helpful. Personalizing the first name makes a big difference in replies." },
      { q: "What if a client asks for changes?", a: "Be flexible and willing to discuss changes. Offer to revise the estimate based on their feedback. Do not overthink the wording, just be genuine and brief." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an estimate message template for my business.",
  },
  {
    slug: "proposal-cover-letter-template",
    title: "Proposal Cover Letter Template (Copy and Paste)",
    description: "A ready to use proposal cover letter template for businesses. Copy it, personalize it, and use it to introduce your proposals.",
    h1: "Proposal Cover Letter Template",
    intro: "A good cover letter introduces your proposal and gets clients to read it. This template is professional, clear, and easy to customize. It is written to sound human, not salesy, so customers actually read the whole message.",
    sections: [
      {
        heading: "The template",
        body: "Dear [Client Name],\n\nThank you for the opportunity to submit a proposal for [Project Name]. We are excited about the possibility of working with you and believe [Business] can deliver exceptional results.\n\nOur proposal includes [brief summary of deliverables] and is designed to meet your specific needs. We have also included pricing, timeline, and our approach to ensure a successful partnership.\n\nWe would welcome the chance to discuss this proposal and answer any questions.\n\nSincerely,\n[Your Name]\n[Business Name]",
      },
      {
        heading: "Shorter version",
        body: "Dear [Client Name],\n\nThank you for the opportunity to submit a proposal for [Project]. We are excited about the possibility of working with you and believe we can deliver exceptional results.\n\nPlease find our proposal attached. We would welcome the opportunity to discuss it further.\n\nSincerely,\n[Your Name]",
        bullets: [
          "Keep it professional and concise",
          "Highlight your unique value",
          "Invite questions or discussion",
        ],
      },
      {
        heading: "Tips for a great cover letter",
        body: "Keep cover letters professional and concise. Highlight your unique value and why you are the best choice. Invite questions or discussion to move forward. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
    ],
    faqs: [
      { q: "Should I include a cover letter with proposals?", a: "Yes. A cover letter introduces your proposal and gets clients to read it. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "How long should a proposal cover letter be?", a: "Keep it under 300 words. The proposal itself should contain the details, not the cover letter. It gives customers a simple way to help without feeling pressured." },
      { q: "What should I include in a cover letter?", a: "Include a brief introduction, your unique value, and a call to action. Keep it professional and concise. A polite tone protects your brand and encourages honest feedback." },
      { q: "Should I personalize cover letters?", a: "Yes. Personalize cover letters with client details and project specifics. Generic letters get ignored. Timing and a direct link matter more than perfect wording. Customers appreciate businesses that ask respectfully and mean it." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a proposal cover letter template for my business.",
  },
  {
    slug: "onboarding-checklist-template",
    title: "Onboarding Checklist Template (Copy and Paste)",
    description: "A ready to use onboarding checklist template for new employees or clients. Copy it, customize it, and ensure a smooth onboarding process.",
    h1: "Onboarding Checklist Template",
    intro: "A good onboarding checklist ensures new employees or clients have everything they need. This template is comprehensive and easy to customize. It gives you a solid starting point that you can adapt to any situation.",
    sections: [
      {
        heading: "The template",
        body: "Onboarding Checklist for [Name/Role]\n\nBefore Day 1:\n- [Task 1]\n- [Task 2]\n- [Task 3]\n\nDay 1:\n- [Welcome and introductions]\n- [Workspace setup]\n- [Required training]\n\nWeek 1:\n- [Role specific training]\n- [Meet the team]\n- [First assignment]\n\nWeek 2:\n- [Check in and feedback]\n- [Additional training if needed]\n- [Set goals and expectations] A direct link or QR code removes friction and gets more completed actions.",
      },
      {
        heading: "Shorter version",
        body: "Onboarding Checklist:\n\nBefore Day 1: [Tasks]\nDay 1: [Welcome, setup, training]\nWeek 1: [Training, introductions, first assignment]\nWeek 2: [Check in, feedback, goals] Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool.",
        bullets: [
          "Include all necessary tasks",
          "Organize by timeline",
          "Customize for role or client type",
        ],
      },
      {
        heading: "Tips for a great onboarding checklist",
        body: "Include all necessary tasks organized by timeline. Customize for different roles or client types. Review and update regularly based on feedback. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it.",
      },
    ],
    faqs: [
      { q: "What should I include in an onboarding checklist?", a: "Include all necessary tasks like setup, training, introductions, and first assignments organized by timeline. Keep it brief, friendly, and free of pressure or incentives. It is okay to test a few versions and keep what works best." },
      { q: "How long should onboarding last?", a: "Onboarding typically lasts 2 to 4 weeks. Adjust based on role complexity and client needs. Simple requests get answered, complicated ones get ignored. It is a simple, honest approach that keeps customers comfortable." },
      { q: "Should I customize onboarding checklists?", a: "Yes. Customize for different roles, departments, or client types. Generic checklists get less engagement. This works for most small businesses and is easy to personalize." },
      { q: "How do I measure onboarding success?", a: "Track completion rates, time to productivity, and feedback. Adjust the checklist based on results. You can adjust the wording to match your brand and audience." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an onboarding checklist template for my business.",
  },
  {
    slug: "meeting-agenda-template",
    title: "Meeting Agenda Template (Copy and Paste)",
    description: "A ready to use meeting agenda template for businesses. Copy it, customize it, and use it to plan productive meetings.",
    h1: "Meeting Agenda Template",
    intro: "A good agenda makes meetings productive. This template helps you plan meetings with clear objectives and time allocations. Copy it, swap in your details, and send it through the channel your customers already use.",
    sections: [
      {
        heading: "The template",
        body: "Meeting Agenda: [Meeting Name]\nDate: [Date]\nTime: [Time]\nLocation: [Location/Link]\n\nAttendees: [Names]\n\n1. Welcome and introductions (5 min)\n2. Review previous meeting notes (5 min)\n3. [Topic 1] (15 min)\n4. [Topic 2] (15 min)\n5. Action items and next steps (10 min)\n\nNotes:\n[Add any additional notes or context] Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "Shorter version",
        body: "Meeting Agenda: [Name]\nDate/Time/Location: [Details]\nAttendees: [Names]\n\n1. [Topic 1] (Time)\n2. [Topic 2] (Time)\n3. Action items (Time) Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation.",
        bullets: [
          "Include time allocations",
          "List attendees",
          "Add action items",
        ],
      },
      {
        heading: "Tips for a great agenda",
        body: "Include time allocations for each topic, list attendees, and add action items. Share the agenda before the meeting so attendees can prepare. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible.",
      },
    ],
    faqs: [
      { q: "Should I include time allocations in agendas?", a: "Yes. Time allocations keep meetings on track and ensure all topics are covered. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
      { q: "How far in advance should I send agendas?", a: "Send agendas 24 to 48 hours before the meeting so attendees can prepare. Consistency matters more than fancy wording when asking for reviews. A clear link and a short message get more responses every time." },
      { q: "Should I include action items in agendas?", a: "Yes. Including action items helps track progress and ensures accountability. It is fine to adapt the template to fit your business style. Honest, voluntary requests are always the safest approach." },
      { q: "How do I keep meetings on track?", a: "Stick to the agenda, manage time allocations, and address off topic discussions separately. Short, friendly messages get read more often than long ones. Personalizing the first name makes a big difference in replies." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a meeting agenda template for my business.",
  },
  {
    slug: "project-status-update-template",
    title: "Project Status Update Template (Copy and Paste)",
    description: "A ready to use project status update template for businesses. Copy it, customize it, and use it to report project progress.",
    h1: "Project Status Update Template",
    intro: "Status updates keep stakeholders informed. This template reports progress, risks, and next steps clearly and professionally. It works for email, text, WhatsApp, and chat, so you can reuse it anywhere.",
    sections: [
      {
        heading: "The template",
        body: "Project Status Update: [Project Name]\nDate: [Date]\n\nOverall Status: [On Track / At Risk / Off Track]\n\nProgress:\n- [Completed item 1]\n- [Completed item 2]\n- [Completed item 3]\n\nCurrent Work:\n- [Current task 1]\n- [Current task 2]\n\nUpcoming:\n- [Next task 1]\n- [Next task 2]\n\nRisks/Issues:\n- [Risk or issue 1]\n- [Risk or issue 2]\n\nNext Steps:\n- [Action item 1]\n- [Action item 2]",
      },
      {
        heading: "Shorter version",
        body: "Status Update: [Project]\nDate: [Date]\nStatus: [On Track/At Risk/Off Track]\n\nCompleted: [Items]\nCurrent: [Tasks]\nUpcoming: [Tasks]\nRisks: [Issues]\nNext Steps: [Actions] Keep it short enough to read on a phone without losing the customer attention. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy.",
        bullets: [
          "Include overall status",
          "List completed and current work",
          "Mention risks and next steps",
        ],
      },
      {
        heading: "Tips for a great status update",
        body: "Include overall status, completed work, current tasks, upcoming work, risks, and next steps. Keep it clear and concise for easy scanning. Always proofread for typos and make sure the link works before sending. Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
    ],
    faqs: [
      { q: "How often should I send project status updates?", a: "Send updates weekly or bi weekly depending on project complexity and stakeholder needs. Do not overthink the wording, just be genuine and brief. This keeps the conversation positive and the ask easy to ignore if needed." },
      { q: "What should I include in status updates?", a: "Include overall status, completed work, current tasks, upcoming work, risks, and next steps. It gives customers a simple way to help without feeling pressured. A polite tone protects your brand and encourages honest feedback." },
      { q: "How do I report project risks?", a: "List risks and issues clearly with potential impact and mitigation plans. Be honest about challenges. Timing and a direct link matter more than perfect wording." },
      { q: "Should I include metrics in status updates?", a: "Yes. Include relevant metrics like progress percentage, budget status, or timeline adherence. Customers appreciate businesses that ask respectfully and mean it. Keep it brief, friendly, and free of pressure or incentives." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need a project status update template for my business.",
  },
  {
    slug: "email-signature-template",
    title: "Email Signature Template for Business (Copy and Paste)",
    description: "A ready to use email signature template for businesses. Copy it, customize it, and use it to look professional in every email.",
    h1: "Email Signature Template for Business",
    intro: "A professional email signature builds trust and credibility. This template includes all necessary elements and is easy to customize. Personalize the name and link, then send it while the experience is still fresh in their mind.",
    sections: [
      {
        heading: "The template",
        body: "[Your Name]\n[Your Title]\n[Business Name]\n\n[Phone]\n[Email]\n[Website]\n\n[Social Media Links]\n\n[Company Address] Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed.",
      },
      {
        heading: "Shorter version",
        body: "[Your Name]\n[Your Title] | [Business Name]\n[Phone] | [Email] | [Website] A direct link or QR code removes friction and gets more completed actions. Personalize the first line with the customer name or order details when possible. Keep it short enough to read on a phone without losing the customer attention.",
        bullets: [
          "Include name, title, and business",
          "Add contact information",
          "Include social media links",
        ],
      },
      {
        heading: "Tips for a great email signature",
        body: "Keep email signatures clean and professional. Include name, title, business, contact info, and social media links. Use consistent formatting. If you use this often, save it as a template in your messaging tool. Follow up once if there is no reply, then stop to avoid seeming pushy. Always proofread for typos and make sure the link works before sending.",
      },
    ],
    faqs: [
      { q: "What should I include in an email signature?", a: "Include name, title, business, contact info, website, and social media links. Keep it clean and professional. It is okay to test a few versions and keep what works best." },
      { q: "Should I include my photo in email signatures?", a: "Yes, a professional photo builds trust and makes emails more personal. Simple requests get answered, complicated ones get ignored. It is a simple, honest approach that keeps customers comfortable." },
      { q: "How long should an email signature be?", a: "Keep it under 10 lines. Shorter signatures are more readable and professional. This works for most small businesses and is easy to personalize. You can adjust the wording to match your brand and audience." },
      { q: "Should I include social media links?", a: "Yes. Include relevant social media links to help customers connect with you on other platforms. Keeping it voluntary and pressure free protects your reputation. Customers respond better when the ask feels personal and low effort." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an email signature template for my business.",
  },
  {
    slug: "elevator-pitch-template",
    title: "Elevator Pitch Template for Business (Copy and Paste)",
    description: "A ready to use elevator pitch template for businesses. Copy it, customize it, and use it to explain your business in 30 seconds.",
    h1: "Elevator Pitch Template for Business",
    intro: "An elevator pitch explains your business quickly and clearly. This template helps you craft a pitch that gets people interested. It is short enough to read on a phone and clear enough to act on right away.",
    sections: [
      {
        heading: "The template",
        body: "[Business Name] helps [target audience] [solve problem] by [unique solution]. Unlike [competitors], we [unique value proposition]. Would you be open to learning more? Keep the wording plain and friendly so it sounds like a real person wrote it. Swap the bracketed placeholders for your business name, link, and details before sending.",
      },
      {
        heading: "Example for a marketing agency",
        body: "[Agency Name] helps small businesses grow by providing affordable digital marketing services. Unlike traditional agencies, we offer flexible pricing and fast turnaround. Would you be open to a quick chat? Send it through the channel your customers already use, like email, text, or WhatsApp. Time it to the moment of highest satisfaction for the best response rate.",
        bullets: [
          "Keep it under 30 seconds",
          "Focus on the problem you solve",
          "Highlight your unique value",
        ],
      },
      {
        heading: "Tips for a great elevator pitch",
        body: "Keep pitches under 30 seconds. Focus on the problem you solve, your unique value, and a clear call to action. Practice until it feels natural. Avoid pressure or incentives, since honest voluntary requests protect your reputation. Test one version, check the response rate, and adjust the wording if needed. A direct link or QR code removes friction and gets more completed actions.",
      },
    ],
    faqs: [
      { q: "How long should an elevator pitch be?", a: "Keep it under 30 seconds or about 75 words. Shorter pitches are more memorable. Consistency matters more than fancy wording when asking for reviews. A clear link and a short message get more responses every time." },
      { q: "What should I include in an elevator pitch?", a: "Include who you help, what problem you solve, your unique value, and a call to action. It is fine to adapt the template to fit your business style." },
      { q: "Should I memorize my elevator pitch?", a: "Yes. Memorize the key points but be ready to adapt the pitch to different audiences and situations. Honest, voluntary requests are always the safest approach." },
      { q: "How do I practice my elevator pitch?", a: "Practice with colleagues, friends, or by recording yourself. The more you practice, the more natural it becomes. Short, friendly messages get read more often than long ones." },
    ],
    whatsappMessage: "Hi BulkReviewer, I need an elevator pitch template for my business.",
  },
];
