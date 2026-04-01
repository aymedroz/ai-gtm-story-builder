/**
 * Hardcoded GTM story content. Selections shape the narrative; tone adjusts phrasing.
 */

export const dropdownOptions = {
  audience: [
    'Startup founder',
    'Marketing leader',
    'Sales leader',
    'Partnerships lead',
  ],
  productType: [
    'AI assistant',
    'Analytics platform',
    'Collaboration tool',
    'Learning product',
  ],
  businessGoal: [
    'Drive awareness',
    'Increase conversions',
    'Improve onboarding',
    'Shorten sales cycle',
  ],
  tone: [
    'Executive',
    'Bold',
    'Friendly',
    'Technical-lite',
  ],
}

const toneVoice = {
  'Executive': {
    hook: 'Lead with outcomes',
    closer: 'Keep the story crisp, credible, and decision-oriented.',
  },
  'Bold': {
    hook: 'Challenge the status quo',
    closer: 'Name the cost of waiting—then own the alternative.',
  },
  'Friendly': {
    hook: 'Meet teams where they are',
    closer: 'Keep language human; let proof do the heavy lifting.',
  },
  'Technical-lite': {
    hook: 'Make the complex feel clear',
    closer: 'Translate the product into practical value without overloading detail.',
  },
}

function voice(tone) {
  return toneVoice[tone] ?? toneVoice['Executive']
}

/**
 * @param {{ audience: string, productType: string, businessGoal: string, tone: string }} s
 */
const storyBundles = {
  'Startup founder|AI assistant|Increase conversions|Executive': {
    positioning:
      'Our AI assistant helps startups convert more high-intent visitors by delivering fast, context-aware guidance at the exact moment prospects are deciding whether to engage, book, or buy. It acts as an always-on conversion layer across your funnel, turning interest into action without adding headcount.',

    heroCopy: {
      headline: 'Convert more pipeline with an AI assistant built for revenue moments.',
      subhead:
        'Engage qualified prospects instantly, answer critical questions in real time, and guide buyers to the next step—so your team captures more demand without slowing down growth.',
    },

    valueProps: [
      {
        title: '24/7 qualification',
        text: 'Turn website traffic into qualified conversations around the clock.',
      },
      {
        title: 'Lower drop-off',
        text: 'Reduce friction by answering buyer questions in real time.',
      },
      {
        title: 'Lean growth',
        text: 'Accelerate conversion without expanding your sales team.',
      },
    ],

    objections: [
      {
        objection: 'We’re too early-stage for this.',
        rebuttal:
          'That is exactly when conversion efficiency matters most. The assistant helps your existing traffic perform better before you hire additional GTM headcount.',
      },
      {
        objection: 'We do not want a generic chatbot experience.',
        rebuttal:
          'This is designed to reflect your product, messaging, and funnel goals, so responses feel on-brand, relevant, and commercially useful.',
      },
      {
        objection: 'Will this actually drive revenue, or just engagement?',
        rebuttal:
          'The assistant is optimized for measurable actions like demo bookings, qualified handoffs, and pipeline progression—not passive interaction.',
      },
    ],

    demoTalkTrack: [
      'Here’s what this looks like in practice.',
      'A prospect lands on your site with interest, but also friction—questions, hesitation, and competing priorities.',
      'The AI assistant engages immediately with relevant, product-aware answers tailored to that stage of the buyer journey.',
      'Instead of losing momentum, the visitor gets clarity and a clear next step.',
      'That means more qualified conversations, less drop-off, and stronger conversion performance from the traffic you already have.',
      'For a startup team, it is a practical way to scale buyer engagement without scaling headcount at the same pace.',
    ],

    followUpEmail: {
      subject: 'Great meeting today',
      body:
        'Hi [Name],\n\nThanks again for the time today. It was great to walk through how the AI assistant can help your team capture more high-intent demand, reduce drop-off, and convert more of the traffic you already have.\n\nBased on our conversation, I believe there’s a strong opportunity to use it as a conversion layer that supports growth without requiring immediate GTM headcount expansion.\n\nHappy to share next steps, example use cases, or a tailored rollout approach if helpful.\n\nBest,\n[Your Name]',
    },

    socialPost:
      'Most startups do not have a traffic problem. They have a conversion problem.\n\nAn effective AI assistant is not just a support widget. It is a revenue tool: answering buyer questions in real time, reducing friction, and moving high-intent prospects toward action.\n\nThe opportunity is simple: convert more of the demand you already worked hard to earn.',
  },

  'Marketing leader|Analytics platform|Drive awareness|Bold': {
    positioning:
      'Our analytics platform gives marketing leaders a clear view of what is actually driving market visibility, message traction, and brand momentum. Instead of relying on fragmented signals, teams get the intelligence to see what is resonating, where awareness is building, and how to act faster than the market.',

    heroCopy: {
      headline: 'Stop guessing what’s building awareness. Start seeing it.',
      subhead:
        'Track the signals that matter, uncover what is gaining traction, and give your team the insight to shape stronger campaigns, sharper messaging, and faster market impact.',
    },

    valueProps: [
      {
        title: 'Message traction',
        text: 'See which messages and campaigns are gaining traction.',
      },
      {
        title: 'Early signal detection',
        text: 'Spot shifts in audience attention before competitors do.',
      },
      {
        title: 'Actionable awareness insight',
        text: 'Turn fragmented awareness signals into clearer decisions.',
      },
    ],

    objections: [
      {
        objection: 'We already have dashboards.',
        rebuttal:
          'Most dashboards report activity. This platform reveals traction, patterns, and awareness signals your team can actually act on.',
      },
      {
        objection: 'Awareness is hard to measure accurately.',
        rebuttal:
          'Perfect measurement is not the goal. Better signal clarity is. This gives your team a stronger read on momentum, reach, and message resonance.',
      },
      {
        objection: 'Our team does not need another analytics tool.',
        rebuttal:
          'This is not more reporting overhead. It is a faster way to understand what is breaking through so your team can make better decisions sooner.',
      },
    ],

    demoTalkTrack: [
      'Let me show you what makes this different.',
      'Most marketing teams have no shortage of data, but very little clarity on what is truly breaking through.',
      'This platform surfaces the signals behind awareness—what messages are landing, where traction is building, and how audience attention is shifting.',
      'Instead of waiting until after a campaign to interpret results, your team can see momentum earlier and adjust faster.',
      'That means stronger messaging, smarter prioritization, and better awareness outcomes.',
      'For marketing leaders, it creates a much clearer line between market noise and real brand movement.',
    ],

    followUpEmail: {
      subject: 'Great connecting today',
      body:
        'Hi [Name],\n\nThanks again for the conversation today. I enjoyed walking through how the platform helps marketing leaders move beyond surface-level reporting and get a clearer view of what is actually driving awareness.\n\nI think there is a strong opportunity here to help your team identify message traction earlier, respond faster to market signals, and make sharper campaign decisions with more confidence.\n\nHappy to send over next steps, additional examples, or a more tailored point of view based on your team’s goals.\n\nBest,\n[Your Name]',
    },

    socialPost:
      'Awareness is not just about reach. It is about traction.\n\nThe best marketing teams are not asking, “How much did we publish?” They are asking, “What is actually breaking through?”\n\nA strong analytics platform helps answer that faster—so teams can spot momentum early, sharpen messaging, and drive awareness with more precision.',
  },
  'Sales leader|Collaboration tool|Shorten sales cycle|Executive': {
    positioning:
      'Our collaboration tool helps sales leaders reduce deal friction by keeping internal teams and customer stakeholders aligned throughout the buying process. It creates a shared workspace for faster decisions, cleaner handoffs, and more consistent deal progression from first conversation to close.',

    heroCopy: {
      headline: 'Shorten the path to close with collaboration built for complex deals.',
      subhead:
        'Unify sales, internal stakeholders, and buyers in one shared workflow so deals move faster, next steps stay clear, and momentum does not get lost between meetings.',
    },

    valueProps: [
      {
        title: 'Stakeholder alignment',
        text: 'Keep every stakeholder aligned on next steps.',
      },
      {
        title: 'Less deal friction',
        text: 'Reduce delays caused by fragmented communication.',
      },
      {
        title: 'Faster coordination',
        text: 'Move deals forward with faster, cleaner coordination.',
      },
    ],

    objections: [
      {
        objection: 'Our team already uses Slack, email, and CRM.',
        rebuttal:
          'Those tools store activity. This tool drives deal coordination by keeping conversations, stakeholders, and actions connected in one place.',
      },
      {
        objection: 'We do not want to introduce another workflow.',
        rebuttal:
          'The goal is not more process. It is less friction. This simplifies collaboration around live deals so teams spend less time chasing updates.',
      },
      {
        objection: 'Will buyers actually engage with it?',
        rebuttal:
          'When collaboration is clear and useful, buyers respond. A more organized buying experience helps stakeholders stay aligned and decisions happen faster.',
      },
    ],

    demoTalkTrack: [
      'Let me show you where this creates value.',
      'In most sales cycles, deals slow down when communication gets fragmented across teams, tools, and stakeholders.',
      'This collaboration tool gives everyone involved a single place to manage next steps, share context, and stay aligned throughout the process.',
      'Instead of losing momentum between calls, teams can keep actions visible and decisions moving.',
      'That reduces internal bottlenecks, improves buyer coordination, and shortens time to close.',
      'For sales leaders, it is a practical way to create more consistent deal velocity across the pipeline.',
    ],

    followUpEmail: {
      subject: 'Great speaking today',
      body:
        'Hi [Name],\n\nThanks again for the time today. I appreciated the opportunity to walk through how the collaboration tool can help your team reduce deal friction, improve stakeholder alignment, and shorten the sales cycle.\n\nBased on our conversation, I believe there is strong potential to create a more structured buying experience for both your internal teams and your customers, which can lead to faster decisions and more consistent deal progression.\n\nHappy to send additional examples, next steps, or a more tailored view of how this could fit your sales process.\n\nBest,\n[Your Name]',
    },

    socialPost:
      'Sales cycles do not usually slow down because of lack of interest.\nThey slow down because alignment breaks.\n\nWhen internal teams and buyer stakeholders are working across disconnected tools, momentum gets lost and decisions take longer.\n\nA strong collaboration layer can change that by making next steps clear, coordination easier, and the path to close much shorter.',
  }
}
export function getStoryBundle(s) {
  const { audience, productType, businessGoal, tone } = s
  const key = `${audience}|${productType}|${businessGoal}|${tone}`

  if (storyBundles[key]) {
    return storyBundles[key]
  }
  const v = voice(tone)

  return {
    positioning: `${productType} for ${audience.toLowerCase()}—positioned around ${businessGoal.toLowerCase()}. You are not selling features; you are selling a decision shortcut: fewer meetings, faster time-to-value, and a clear owner for outcomes. ${v.hook}: frame the problem in their language, then show how your approach collapses risk compared to stitching together point tools or bespoke builds.`,

    heroCopy: {
      headline: `${businessGoal.split('&')[0].trim()}, without the drag`,
 
      subhead: `The ${productType.toLowerCase()} built for ${audience.toLowerCase()} who need speed, clarity, and a story finance and procurement can repeat.`,
    },

    valueProps: [
      {
        title: 'Time-to-value',
        text: `Ship outcomes in weeks, not quarters—so ${businessGoal.toLowerCase()} shows up in the metrics your leadership reviews.`,
      },
      {
        title: 'Fit for the buyer',
        text: `Purpose-built for ${audience.toLowerCase()}: workflows, guardrails, and proof points that match how they buy and adopt.`,
      },
      {
        title: 'Defensible differentiation',
        text: `Clear “why us” vs. DIY and generic ${productType.toLowerCase()} alternatives—anchored in data, references, and a crisp narrative.`,
      },
    ],

    objections: [
      {
        objection: '“We already have tools that sort of do this.”',
        rebuttal: `Bundle the comparison: show total cost of ownership, integration tax, and who actually maintains the glue. Position your ${productType.toLowerCase()} as the system of action—not another dashboard.`,
      },
      {
        objection: '“We need to see ROI before we commit.”',
        rebuttal: `Offer a bounded pilot with pre-agreed success metrics tied to ${businessGoal.toLowerCase()}. Lead with a baseline, a 30–60 day plan, and what “good” looks like on their terms.`,
      },
      {
        objection: '“Security / procurement will slow this down.”',
        rebuttal: `Bring the packet early: architecture, data flow, subprocessors, and a staged rollout for ${audience.toLowerCase()}. Make “yes” the path of least resistance.`,
      },
    ],

    demoTalkTrack: [
      `Open with the buyer’s world: what ${audience.toLowerCase()} are measured on, and where ${businessGoal.toLowerCase()} breaks today.`,
      `Show one hero workflow in your ${productType.toLowerCase()}—the shortest path from intent to outcome. Narrate decisions, not clicks.`,
      `Pause for the “so what”: quantify impact in their vocabulary (hours saved, pipeline influenced, risk reduced, adoption rate).`,
      `Close with next step: who needs to be in the room, what evidence you will bring, and a timeline that respects procurement.`,
    ],

    followUpEmail: {
      subject: `Recap: ${productType} × ${businessGoal.split('&')[0].trim()}`,
      body: `Hi — thanks for the conversation.\n\nI’m following up with three takeaways:\n1) How ${audience.toLowerCase()} typically approach ${businessGoal.toLowerCase()} with a ${productType.toLowerCase()} like ours.\n2) The fastest way to validate fit without boiling the ocean.\n3) The proof package we can share so security and finance stay aligned.\n\n${v.closer}\n\nIf helpful, I can send a one-pager and a 20-minute deep dive tailored to your stack.`,
    },

    socialPost: `${v.hook}: ${productType} isn’t magic—it’s focus. For ${audience.toLowerCase()}, winning ${businessGoal.toLowerCase()} means a story everyone can repeat. Build the narrative before you scale the spend. #GTM #ProductMarketing`,
  
  }
}
