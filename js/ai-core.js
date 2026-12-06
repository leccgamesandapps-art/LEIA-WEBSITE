/**
 * LEIA AI CORE LIBRARY
 * - RESPOND
 * - THINKING
 * - RESTRICTIONS
 * - FOLLOW TERMS / POLICY
 * - CREATE, BUILD, MAKE PROJECT
 * - Credit-aware media generation
 *
 * This is the local Brain Core simulation.
 * In production this would call your own LEIA backend / model.
 * No external AI provider keys are used for the core.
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
    const isBuild = /build|create|make|code|website|app|android|project|html|css|js|react|next/.test(lower);
    const isMedia = /image|picture|photo|video|music|song|generate|draw|animate/.test(lower);

    return {
      intent: isBuild ? "build" : isMedia ? "media" : "chat",
      needsCredits: isMedia,
      estimatedCredits: isMedia ? 5 : 0,
      isUnlimited: isBuild
    };
  }

  function applyPersonality(text, aiName) {
    if (aiName === "LEXUS") {
      return `**LEXUS**\n${text}\n\n— Ready for next task.`;
    }
    if (aiName === "MARK") {
      return `Hey, here's what I put together for you:\n\n${text}\n\nLet me know if you want me to adjust anything.`;
    }
    if (aiName === "SUSIE") {
      return `Uhm... okay, I tried my best!\n\n${text}\n\nDid that help? I can explain more if you want~`;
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

  async function respond({ message, ai = "LEXUS", user = {}, context = {} }) {
    const policy = followPolicy(message);
    if (!policy.allowed) {
      return { text: policy.reply, creditsSpent: 0 };
    }

    const thought = think(message, ai, user);

    if (thought.needsCredits && (user.credits || 0) < thought.estimatedCredits) {
      return {
        text: applyPersonality(
          `You need ${thought.estimatedCredits} credits for this media request, but you only have ${user.credits || 0}. Upgrade to Pro or wait for daily refresh.`,
          ai
        ),
        creditsSpent: 0
      };
    }

    let reply = "";

    if (thought.intent === "build") {
      reply = `I can help you build that. Here's a starting point / structure based on your request:\n\n` +
        `\`\`\`\n// LEIA Build Mode — Unlimited\n// Request: ${message.slice(0, 120)}...\n\n` +
        `// Example scaffold (expand as needed)\n` +
        `function main() {\n  console.log("LEIA project started");\n}\n\`\`\`\n\n` +
        `Tell me the stack (HTML/JS, Next.js, Android Kotlin, etc.) and I'll generate the full files.`;
    } else if (thought.intent === "media") {
      reply = `Media generation request noted.\n` +
        `In production this would call LEIA's own image/video/music models.\n` +
        `For now: mock result — "Generated asset ready" (costs ${thought.estimatedCredits} credits).\n` +
        `Describe the style or aspect ratio if you want a refined version.`;
    } else {
      reply = `Got it. Here's my take:\n\n` +
        `You said: "${message}"\n\n` +
        `I can expand on this, turn it into code, a website plan, or keep chatting. What would you like next?`;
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
    version: "0.1.0-core"
  };
})();

window.LEIA_CORE = LEIA_CORE;
