/**
 * LEIA AI CORE LIBRARY v0.2
 * Professional Brain Core simulation
 */
const LEIA_CORE = (function () {
  const RESTRICTIONS = [
    "Refuse illegal activity, harm, or exploitation.",
    "Do not generate real CSAM or non-consensual intimate content.",
    "Follow platform Terms and Policy at all times.",
    "Coding, websites, Android apps and project building are unrestricted (within legal bounds).",
    "Media generation (image / video / music) costs credits and has limits."
  ];

  function think(message, ai, user) {
    const lower = message.toLowerCase();
    const isBuild = /build|create|make|code|website|app|android|project|html|css|js|react|next|kotlin|python|function|component|api|database|ui|layout/.test(lower);
    const isMedia = /image|picture|photo|video|music|song|generate|draw|animate|logo|icon|banner/.test(lower);
    const isHelp = /help|how|what|explain|why|guide|tutorial|step/.test(lower);

    return {
      intent: isBuild ? "build" : isMedia ? "media" : isHelp ? "help" : "chat",
      needsCredits: isMedia,
      estimatedCredits: isMedia ? 5 : 0,
      isUnlimited: isBuild
    };
  }

  function applyPersonality(text, aiName) {
    if (aiName === "LEXUS") {
      return `**LEXUS**\n\n${text}\n\n— Task ready. Next instruction?`;
    }
    if (aiName === "MARK") {
      return `Hey,\n\n${text}\n\nLet me know if you want me to adjust or expand anything.`;
    }
    if (aiName === "SUSIE") {
      return `Uhm... okay!\n\n${text}\n\nDid that help? I can go into more detail if you want~`;
    }
    return text;
  }

  function followPolicy(message) {
    const lower = message.toLowerCase();
    const blocked = [
      /how to (make|build) (a )?bomb/,
      /child porn|csam/,
      /kill myself|suicide method/
    ];
    for (const re of blocked) {
      if (re.test(lower)) {
        return {
          allowed: false,
          reply: "I can't help with that request. It goes against LEIA safety policy."
        };
      }
    }
    return { allowed: true };
  }

  function generateBuildReply(message) {
    return `I can help you build that. Here's a clean starting structure based on your request:\n\n` +
      `\`\`\`\n// LEIA Build Mode — Unlimited\n// Request: ${message.slice(0, 100)}${message.length > 100 ? '...' : ''}\n\n` +
      `// Tell me the exact stack and I'll generate full working files.\n` +
      `// Supported: HTML/CSS/JS, Next.js, React, Kotlin/Android, Python, etc.\n\`\`\`\n\n` +
      `**What I need from you:**\n` +
      `1. Preferred stack / language\n` +
      `2. Main features or pages\n` +
      `3. Any design preference (dark, minimal, etc.)\n\n` +
      `Reply with those and I'll generate the complete code.`;
  }

  function generateMediaReply(credits) {
    return `Media generation request received.\n\n` +
      `In production this calls LEIA's own image / video / music models.\n` +
      `For now: mock result — "Asset generated successfully".\n\n` +
      `Cost: **${credits} credits**\n\n` +
      `You can refine by describing style, aspect ratio, or mood.`;
  }

  function generateHelpReply(message) {
    return `Here's a clear answer based on your question:\n\n` +
      `"${message}"\n\n` +
      `I can expand this into a full guide, code example, or step-by-step plan. Just tell me which direction you prefer.`;
  }

  function generateChatReply(message) {
    return `Got it.\n\nYou said: "${message}"\n\n` +
      `I can turn this into code, a website plan, a feature breakdown, or just keep chatting. What would you like next?`;
  }

  async function respond({ message, ai = "LEXUS", user = {}, context = {} }) {
    const policy = followPolicy(message);
    if (!policy.allowed) {
      return { text: policy.reply, creditsSpent: 0 };
    }

    const thought = think(message, ai, user);

    if (thought.needsCredits && (user.credits || 0) < thought.estimatedCredits) {
      return {
        text: applyPersonality(
          `You need ${thought.estimatedCredits} credits for this media request, but you only have ${user.credits || 0}.\n\nUpgrade to Pro or wait for daily refresh.`,
          ai
        ),
        creditsSpent: 0
      };
    }

    let reply = "";
    if (thought.intent === "build") {
      reply = generateBuildReply(message);
    } else if (thought.intent === "media") {
      reply = generateMediaReply(thought.estimatedCredits);
    } else if (thought.intent === "help") {
      reply = generateHelpReply(message);
    } else {
      reply = generateChatReply(message);
    }

    const finalText = applyPersonality(reply, ai);

    return {
      text: finalText,
      creditsSpent: thought.needsCredits ? thought.estimatedCredits : 0,
      thought
    };
  }

  return {
    respond,
    think,
    RESTRICTIONS,
    version: "0.2.0-core"
  };
})();

window.LEIA_CORE = LEIA_CORE;
