import DOMPurify from "dompurify";

const EMOJI_RULES = [
  [/^(hi|hello|hey|greetings|good (morning|afternoon|evening))/i, "👋", "😊", true],
  [/(calculus|derivative|integral|equation|math|algebra|geometry|formula|solve)/i, "📐", "🧮"],
  [/(python|javascript|code|programming|function|variable|array|loop|algorithm|react|html|css)/i, "💻", "⚙️"],
  [/(physics|chemistry|biology|science|atom|molecule|energy|force|gravity|experiment)/i, "🔬", "🧪"],
  [/(essay|writing|literature|paragraph|thesis|argument|structure|grammar|story|poem)/i, "📝", "✍️"],
  [/(history|historical|war|revolution|century|ancient|empire|civilization)/i, "📜", "🏛️"],
  [/(help|assist|support|guide|how to|how do|explain)/i, "🙋", "💡"],
  [/(step|list|first|second|third|next|then|finally|tip)/i, "📋", "✅"],
  [/(\?|question|why|what|when|where|who|how)/i, "❓", "🤔"],
  [/(great|congrat|awesome|well done|success|correct|perfect|excellent|good job)/i, "🎉", "👏"],
  [/(error|wrong|mistake|careful|warning|incorrect|avoid|fix)/i, "⚠️", "🔧"],
  [/(music|art|paint|draw|song|melody|design|creative)/i, "🎨", "🎵"],
];

const EMOJI_TEST = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

function pickEmojis(text) {
  const trimmed = text.trim();
  const lower = text.toLowerCase();
  for (const [regex, lead, section, onlyStart] of EMOJI_RULES) {
    if (regex.test(onlyStart ? trimmed : lower)) return { lead, section };
  }
  return { lead: "🤖", section: "💬" };
}

/** Converts Gemini markdown-ish text to safe HTML with contextual emojis. */
export function formatBotResponse(text) {
  if (!text) return "";
  const { lead, section } = pickEmojis(text);

  let html = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.*?)__/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/_(.*?)_/g, "<em>$1</em>")
    .replace(/^#### (.*$)/gim, "<h4>$1</h4>")
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    .replace(/^([A-Z][A-Za-z0-9 ,&/\-']{2,40}):/gm, "<strong>$1:</strong>")
    .replace(/\n/g, "<br>")
    .replace(/\*/g, "");

  // Section emoji on headings
  html = html.replace(/(<h[1-4]>)([\s\S]*?)(<\/h[1-4]>)/g, (_, open, content, close) => {
    const c = content.replace(/^\s+/, "");
    return EMOJI_TEST.test(c.charAt(0) + c.charAt(1)) ? open + c + close : `${open}${section} ${c}${close}`;
  });

  // Lead emoji when there is no heading
  if (!/<h[1-4]>/i.test(html)) {
    html = /<strong>/i.test(html)
      ? html.replace(/<strong>(.*?)<\/strong>/i, `<strong>${lead} $1</strong>`)
      : `<span class="emoji-badge">${lead}</span> ${html}`;
  }

  // Lightbulb on short bold phrases
  html = html.replace(/<strong>([^<]{3,60})<\/strong>/g, (m, c) =>
    EMOJI_TEST.test(c) ? m : `<strong>${c} 💡</strong>`
  );

  return DOMPurify.sanitize(html);
}
