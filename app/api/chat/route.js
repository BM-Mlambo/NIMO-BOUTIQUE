import { franc } from "franc"

const memoryStore = new Map()

function detectLanguage(text) {
  const lang = franc(text || "")
  if (lang === "swa") return "swahili"
  if (lang === "fra") return "french"
  if (lang === "spa") return "spanish"
  return "english"
}

function getIntent(message) {
  if (message.includes("hello") || message.includes("hi") || message.includes("hey") ||
      message.includes("habari") || message.includes("hujambo") || message.includes("mambo"))
    return "greeting"

  if (message.includes("price") || message.includes("cost") || message.includes("how much") ||
      message.includes("bei") || message.includes("pesa") || message.includes("cheap") ||
      message.includes("expensive") || message.includes("afford"))
    return "pricing"

  if (message.includes("dress") || message.includes("shoe") || message.includes("jeans") ||
      message.includes("shirt") || message.includes("product") || message.includes("buy") ||
      message.includes("bag") || message.includes("watch") || message.includes("cap") ||
      message.includes("hat") || message.includes("trouser") || message.includes("skirt") ||
      message.includes("blouse") || message.includes("jacket") || message.includes("coat") ||
      message.includes("underwear") || message.includes("sandal") || message.includes("heel") ||
      message.includes("sneaker") || message.includes("clothes") || message.includes("outfit") ||
      message.includes("nguo") || message.includes("viatu") || message.includes("suruali"))
    return "product_search"

  if (message.includes("recommend") || message.includes("suggest") || message.includes("best") ||
      message.includes("popular") || message.includes("trending") || message.includes("new arrival") ||
      message.includes("latest") || message.includes("what do you have") || message.includes("show me"))
    return "recommendation"

  if (message.includes("contact") || message.includes("whatsapp") || message.includes("phone") ||
      message.includes("call") || message.includes("email") || message.includes("reach") ||
      message.includes("mawasiliano") || message.includes("piga simu"))
    return "contact"

  if (message.includes("location") || message.includes("where") || message.includes("address") ||
      message.includes("find you") || message.includes("wapi") || message.includes("shop is"))
    return "location"

  if (message.includes("deliver") || message.includes("shipping") || message.includes("send") ||
      message.includes("courier") || message.includes("nairobi") || message.includes("mombasa") ||
      message.includes("uwasilishaji") || message.includes("lipa"))
    return "delivery"

  if (message.includes("return") || message.includes("exchange") || message.includes("refund") ||
      message.includes("wrong size") || message.includes("damaged") || message.includes("replace"))
    return "returns"

  if (message.includes("size") || message.includes("fit") || message.includes("measurement") ||
      message.includes("small") || message.includes("medium") || message.includes("large") ||
      message.includes("xl") || message.includes("xxl") || message.includes("plus size"))
    return "sizing"

  if (message.includes("pay") || message.includes("mpesa") || message.includes("cash") ||
      message.includes("card") || message.includes("payment") || message.includes("lipa"))
    return "payment"

  if (message.includes("hour") || message.includes("open") || message.includes("close") ||
      message.includes("time") || message.includes("working") || message.includes("weekend") ||
      message.includes("sunday") || message.includes("saturday") || message.includes("saa"))
    return "hours"

  if (message.includes("discount") || message.includes("offer") || message.includes("sale") ||
      message.includes("promo") || message.includes("coupon") || message.includes("deal") ||
      message.includes("punguzo"))
    return "discount"

  if (message.includes("quality") || message.includes("original") || message.includes("fake") ||
      message.includes("genuine") || message.includes("authentic") || message.includes("material"))
    return "quality"

  if (message.includes("thank") || message.includes("asante") || message.includes("bye") ||
      message.includes("goodbye") || message.includes("kwaheri"))
    return "farewell"

  return "unknown"
}

function getReply(intent, language, message) {
  const isSwahili = language === "swahili"

  switch (intent) {
    case "greeting":
      return isSwahili
        ? "Habari 👋 Karibu Nimo Boutique! Tunauza nguo za kisasa za wanaume na wanawake. Naweza kukusaidia vipi?"
        : "Hello 👋 Welcome to Nimo Boutique! We sell modern fashion for men and women. How can I help you today?"

    case "pricing":
      return isSwahili
        ? "Bei zetu zinaanza KSh 1,000 hadi KSh 5,000 kulingana na bidhaa. Je, unataka kujua bei ya bidhaa fulani? 😊"
        : "Our prices range from KSh 1,000 to KSh 5,000 depending on the item. Would you like to know the price of something specific? 😊"

    case "product_search":
      return isSwahili
        ? "Tuna bidhaa nyingi! 🛍️\n\n👗 Madresi\n👠 Viatu\n👖 Suruali za jeans\n👕 Mashati\n👜 Mabegi\n⌚ Saa\n🧢 Kofia\n\nTembelea ukurasa wetu wa Shop au wasiliana nasi WhatsApp: +254 706 839 535"
        : "We have a wide range! 🛍️\n\n👗 Dresses\n👠 Shoes & Heels\n👖 Jeans & Trousers\n👕 Shirts & Blouses\n👜 Bags\n⌚ Watches\n🧢 Caps & Hats\n\nVisit our Shop page or WhatsApp us: +254 706 839 535"

    case "recommendation":
      return "Here's what's popular at Nimo Boutique right now 🔥\n\n👗 Floral Dresses — perfect for any occasion\n👠 Heels & Sandals — elegant and comfortable\n👖 Slim-fit Jeans — for men & women\n👜 Designer-look Bags — stylish & affordable\n\nWhatsApp us to see photos: +254 706 839 535 📱"

    case "contact":
      return "You can reach us here 📱\n\n💬 WhatsApp: +254 706 839 535\n💬 WhatsApp: +254 742 643 770\n\nWe reply fast — usually within minutes!"

    case "location":
      return isSwahili
        ? "Tuko Kilifi Town, karibu na Pwani University, Pwani Kenya 📍\nPia tunafanya uwasilishaji kote Kenya 🚚"
        : "We are located in Kilifi Town, near Pwani University, Coast Kenya 📍\nWe also deliver across Kenya 🚚"

    case "delivery":
      return "Yes, we deliver across Kenya! 🚚\n\nDelivery details:\n📦 Kilifi & Mombasa — same day or next day\n📦 Nairobi & other towns — 1 to 3 days\n\nContact us on WhatsApp to arrange delivery: +254 706 839 535"

    case "returns":
      return "We accept returns and exchanges! 🔄\n\n✅ Wrong size — we'll exchange it\n✅ Damaged item — we'll replace it\n⏰ Contact us within 48 hours of receiving your order\n\nWhatsApp: +254 706 839 535"

    case "sizing":
      return "We stock a full range of sizes 📏\n\nSizes available:\n✅ Small (S)\n✅ Medium (M)\n✅ Large (L)\n✅ XL & XXL\n✅ Plus sizes available\n\nNot sure of your size? WhatsApp us and we'll help you choose: +254 706 839 535"

    case "payment":
      return "We accept multiple payment methods 💳\n\n✅ M-Pesa\n✅ Cash on delivery\n✅ Bank transfer\n\nFor orders WhatsApp us: +254 706 839 535"

    case "hours":
      return "Our business hours 🕐\n\n📅 Monday – Friday: 8:00 AM – 9:00 PM\n📅 Saturday: 9:00 AM – 5:00 PM\n❌ Sunday: Closed\n\nYou can always WhatsApp us anytime: +254 706 839 535"

    case "discount":
      return "We have great deals! 🎉\n\n🏷️ Regular discounts on selected items\n🏷️ Bulk purchase discounts available\n🏷️ Follow us on social media for promos\n\nWhatsApp us to ask about current offers: +254 706 839 535"

    case "quality":
      return "All our products are 100% authentic and high quality ✅\n\nWe carefully select every item we stock to make sure you get the best value for your money. Not satisfied? We'll exchange it! 💯"

    case "farewell":
      return isSwahili
        ? "Asante kwa kutembelea Nimo Boutique! Karibu tena! 👋😊"
        : "Thank you for visiting Nimo Boutique! Come again soon! 👋😊"

    default:
      return isSwahili
        ? "Samahani, sijaelewea vizuri 🤔\nUnaweza kuuliza kuhusu:\n• Bei\n• Bidhaa\n• Uwasilishaji\n• Malipo\n• Mawasiliano\n• Mahali tulipo"
        : "I'm not sure I understood that 🤔\nYou can ask me about:\n• Prices\n• Products\n• Delivery\n• Payment\n• Returns\n• Location & Hours\n• Discounts"
  }
}

export async function POST(req) {
  const body = await req.json()

  const userId = body.userId || "default"
  const rawMessage = body.message || ""
  const message = rawMessage.toLowerCase().trim()

  let memory = memoryStore.get(userId) || { lastTopic: null, history: [] }
  memory.history.push(message)
  memory.history = memory.history.slice(-10)

  const language = detectLanguage(message)
  const intent = getIntent(message)
  const reply = getReply(intent, language, message)

  memory.lastTopic = intent
  memoryStore.set(userId, memory)

  return Response.json({ reply, language, intent })
}