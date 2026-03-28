import { useState, useEffect, useRef, useCallback } from "react";

const PARTS = [
  { id: "welcome", label: "Welcome", icon: "☀" },
  { id: "part1", label: "Part 1", icon: "1" },
  { id: "part2", label: "Part 2", icon: "2" },
  { id: "part3", label: "Part 3", icon: "3" },
  { id: "part4", label: "Part 4", icon: "4" },
  { id: "part5", label: "Part 5", icon: "5" },
  { id: "part6", label: "Part 6", icon: "6" },
  { id: "part7", label: "Part 7", icon: "7" },
  { id: "summary", label: "Summary", icon: "✦" },
];

const AI_PROMPTS = {
  part1: `Based on the following description of my ideal client, analyse the market size and opportunity in [your city]. Consider demographics, birth rates, income levels, and competition: [paste your paragraph]`,
  part3_brief: `My name is [name] and I am a doula based in [city]. Interview me, asking me one question at a time, in order to create a brief for my website. Ask me no more than seven questions, then create a one-page brief, no more than five paragraphs, that I can give to an AI tool to create my website. Here is some initial information: [paste your paragraph from Exercise 1 and your 3 sentences from Exercise 2]`,
  part4: `You are helping me build a complete enquiry system for my doula practice. Interview me one question at a time to understand my practice, then generate: 1) An Enquiry Journey SOP with responses to common enquiries, 2) A discovery call script with questions, 3) A follow-up email template with pricing, 4) A contract template, 5) A deposit confirmation / thank you email. You will already have some information from our earlier conversation. Ask me one question at a time.`,
};

const STORAGE_KEY = "masterclass-data";

function useLocalData() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
  }, [data]);

  const update = useCallback((key, value) => {
    setData(prev => ({ ...prev, [key]: value }));
  }, []);

  return [data, update];
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <button onClick={handleCopy} style={{
      background: copied ? "#3FA47E" : "#EDE8E0",
      color: copied ? "#fff" : "#3FA47E",
      border: "1.5px solid #3FA47E",
      borderRadius: 8, padding: "8px 18px",
      fontFamily: "'Source Sans 3', sans-serif",
      fontSize: 13, fontWeight: 600, cursor: "pointer",
      transition: "all 0.25s ease",
    }}>
      {copied ? "Copied ✓" : "Copy prompt"}
    </button>
  );
}

function AIPromptBox({ prompt, label }) {
  return (
    <div style={{
      background: "#F8F6F2", border: "1px solid #E0DBD2",
      borderRadius: 12, padding: "20px 22px", marginTop: 12,
    }}>
      <div style={{
        fontFamily: "'Source Sans 3', sans-serif", fontSize: 11,
        fontWeight: 700, color: "#3FA47E", letterSpacing: 1.2,
        textTransform: "uppercase", marginBottom: 8,
      }}>
        {label || "AI Prompt"}
      </div>
      <p style={{
        fontFamily: "'Lora', serif", fontStyle: "italic",
        fontSize: 14, lineHeight: 1.65, color: "#555", margin: "0 0 14px",
      }}>
        {prompt}
      </p>
      <CopyButton text={prompt} />
    </div>
  );
}

function TextField({ dataKey, data, update, placeholder, rows = 3, label, hint }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && (
        <label style={{
          display: "block", fontFamily: "'Source Sans 3', sans-serif",
          fontSize: 14, fontWeight: 600, color: "#333", marginBottom: 4,
        }}>{label}</label>
      )}
      {hint && (
        <p style={{
          fontFamily: "'Source Sans 3', sans-serif", fontSize: 13,
          color: "#888", margin: "0 0 6px", lineHeight: 1.4,
        }}>{hint}</p>
      )}
      <textarea
        value={data[dataKey] || ""}
        onChange={e => update(dataKey, e.target.value)}
        placeholder={placeholder || "Write here..."}
        rows={rows}
        style={{
          width: "100%", boxSizing: "border-box",
          fontFamily: "'Source Sans 3', sans-serif", fontSize: 15,
          lineHeight: 1.55, color: "#333",
          background: "#fff", border: "1.5px solid #DDD8CF",
          borderRadius: 10, padding: "14px 16px",
          resize: "vertical", outline: "none",
          transition: "border-color 0.2s",
        }}
        onFocus={e => e.target.style.borderColor = "#3FA47E"}
        onBlur={e => e.target.style.borderColor = "#DDD8CF"}
      />
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h3 style={{
      fontFamily: "'Source Sans 3', sans-serif", fontSize: 15,
      fontWeight: 700, color: "#333", margin: "28px 0 6px",
    }}>{children}</h3>
  );
}

function Quote({ children }) {
  return (
    <p style={{
      fontFamily: "'Lora', serif", fontStyle: "italic",
      fontSize: 16, color: "#888", margin: "0 0 20px",
      paddingLeft: 16, borderLeft: "3px solid #D5CFC5",
      lineHeight: 1.5,
    }}>{children}</p>
  );
}

function PartHeader({ overline, title, subtitle }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{
        fontFamily: "'Source Sans 3', sans-serif", fontSize: 11,
        fontWeight: 700, color: "#3FA47E", letterSpacing: 1.5,
        textTransform: "uppercase", marginBottom: 6,
      }}>{overline}</div>
      <h2 style={{
        fontFamily: "'Lora', serif", fontSize: 28, fontWeight: 600,
        color: "#2A2A2A", margin: "0 0 8px", lineHeight: 1.2,
      }}>{title}</h2>
      {subtitle && <Quote>{subtitle}</Quote>}
    </div>
  );
}

function PracticeSummaryLink({ text }) {
  return (
    <div style={{
      marginTop: 28, paddingTop: 16,
      borderTop: "1px solid #E0DBD2",
      fontFamily: "'Source Sans 3', sans-serif",
      fontSize: 14, color: "#3FA47E", fontWeight: 600,
    }}>
      → Practice Summary: "{text}"
    </div>
  );
}

/* ─── TABLE STYLES ─── */
const thStyle = {
  padding: "10px 12px", textAlign: "left",
  fontFamily: "'Source Sans 3', sans-serif", fontSize: 13,
  fontWeight: 700, borderBottom: "1.5px solid #DDD8CF",
};
const tdStyle = {
  padding: "10px 12px", textAlign: "left",
  borderBottom: "1px solid #EDEAE4", verticalAlign: "top",
  lineHeight: 1.5,
};

/* ─── PART COMPONENTS ─── */

function WelcomePart() {
  return (
    <div>
      <div style={{
        fontFamily: "'Source Sans 3', sans-serif", fontSize: 11,
        fontWeight: 700, color: "#3FA47E", letterSpacing: 1.5,
        textTransform: "uppercase", marginBottom: 8,
      }}>The One-Person Business Masterclass</div>
      <h1 style={{
        fontFamily: "'Lora', serif", fontSize: 36,
        fontWeight: 600, color: "#2A2A2A", margin: "0 0 6px",
        lineHeight: 1.15,
      }}>Practice Workbook</h1>
      <p style={{
        fontFamily: "'Lora', serif", fontSize: 18,
        color: "#3FA47E", margin: "0 0 28px",
      }}>How to Build a Thriving Doula Practice</p>
      <p style={{
        fontFamily: "'Source Sans 3', sans-serif", fontSize: 15,
        color: "#555", lineHeight: 1.65, margin: "0 0 14px",
      }}>
        This workbook accompanies your masterclass session. Each exercise builds
        towards your One-Page Practice Summary at the end.
      </p>
      <p style={{
        fontFamily: "'Source Sans 3', sans-serif", fontSize: 15,
        color: "#555", lineHeight: 1.65, margin: "0 0 28px",
      }}>
        Everything you type here is saved in your browser for the duration of
        this session. Use the navigation to move between parts as your
        facilitator guides you through the day.
      </p>

      <div style={{
        background: "#F8F6F2", borderRadius: 14,
        padding: "22px 24px",
      }}>
        <div style={{
          fontFamily: "'Source Sans 3', sans-serif", fontSize: 13,
          fontWeight: 700, color: "#3FA47E", letterSpacing: 1,
          textTransform: "uppercase", marginBottom: 14,
        }}>Your exercises</div>
        {[
          ["Part 1", "Your Ideal Family + Market Research with AI", "Who I am for"],
          ["Part 2", "Your Three Sentences + Record and Review", "What I say about my practice"],
          ["Part 3", "Your Getting Found Plan + Content Series + Website with AI", "How families find me"],
          ["Part 4", "Your Enquiry Journey + Build Your Enquiry System with AI", "How I handle enquiries"],
          ["Part 5", "Good, Better, Best Client Experience", "My service experience"],
          ["Part 6", "Your Pricing and Finances", "What I offer / What I charge"],
          ["Part 7", "Your First 30 Days", "My first 30 days"],
        ].map(([part, desc, outcome], i) => (
          <div key={i} style={{
            fontFamily: "'Source Sans 3', sans-serif", fontSize: 14,
            color: "#555", lineHeight: 1.6, marginBottom: 6,
          }}>
            <span style={{ fontWeight: 700, color: "#333" }}>{part}:</span>{" "}
            {desc}{" "}
            <span style={{ color: "#3FA47E" }}>→ {outcome}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Part1({ data, update }) {
  return (
    <div>
      <PartHeader
        overline="Part 1: Knowing Your Place in the World"
        title="Your Ideal Family"
        subtitle="Who are you for, and who needs to find you?"
      />
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 20 }}>
        Write a one-paragraph description of the family you most want to support and why you are the right person for them.
      </p>
      <TextField dataKey="p1_ideal_family" data={data} update={update}
        label="Who is your ideal family?"
        hint="Give them a name if it helps. What stage of life? What worries them? What do they hope for? Where do they spend their time?"
        rows={5} />
      <TextField dataKey="p1_why_you" data={data} update={update}
        label="Why are you the right doula for them?"
        hint="Your approach, your values, your personality, your lived experience."
        rows={4} />

      <SectionTitle>Market Research with AI</SectionTitle>
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#666", lineHeight: 1.55, marginBottom: 4 }}>
        Paste your paragraph above into an AI tool with this prompt:
      </p>
      <AIPromptBox prompt={AI_PROMPTS.part1} />

      <TextField dataKey="p1_ai_reflection" data={data} update={update}
        label="What surprised you? Does it change your thinking?"
        rows={3} />
      <PracticeSummaryLink text="Who I am for" />
    </div>
  );
}

function Part2({ data, update }) {
  return (
    <div>
      <PartHeader
        overline="Part 2: Telling Your Story"
        title="Your Three Sentences"
        subtitle="People don't buy what you do; they buy why you do it. — Simon Sinek"
      />

      <SectionTitle>Why you do this work (your 'why')</SectionTitle>
      <p style={{ fontFamily: "'Lora', serif", fontStyle: "italic", fontSize: 14, color: "#777", margin: "0 0 6px" }}>
        I became a doula because...
      </p>
      <TextField dataKey="p2_why" data={data} update={update} rows={3} />

      <SectionTitle>Who you help</SectionTitle>
      <p style={{ fontFamily: "'Lora', serif", fontStyle: "italic", fontSize: 14, color: "#777", margin: "0 0 6px" }}>
        I help ___ who are...
      </p>
      <TextField dataKey="p2_who" data={data} update={update} rows={3} />

      <SectionTitle>What changes for families when they work with you</SectionTitle>
      <p style={{ fontFamily: "'Lora', serif", fontStyle: "italic", fontSize: 14, color: "#777", margin: "0 0 6px" }}>
        When families work with me, they...
      </p>
      <TextField dataKey="p2_what" data={data} update={update} rows={3} />

      <PracticeSummaryLink text="What I say about my practice" />

      <div style={{ height: 1, background: "#E0DBD2", margin: "32px 0" }} />

      <PartHeader
        overline="Part 2: Telling Your Story"
        title="Record and Review"
      />
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 16 }}>
        Record yourself introducing your practice using your three sentences. Then review it three ways:
      </p>

      <div style={{ overflowX: "auto", marginBottom: 20 }}>
        <table style={{
          width: "100%", borderCollapse: "collapse",
          fontFamily: "'Source Sans 3', sans-serif", fontSize: 14,
        }}>
          <thead>
            <tr style={{ background: "#F0ECE5" }}>
              <th style={{ ...thStyle }}></th>
              <th style={{ ...thStyle, color: "#3FA47E" }}>Just Listen</th>
              <th style={{ ...thStyle, color: "#3FA47E" }}>Just Look</th>
              <th style={{ ...thStyle, color: "#3FA47E" }}>Transcribe</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ ...tdStyle, fontWeight: 700 }}>Method</td>
              <td style={tdStyle}>Auditory Review</td>
              <td style={tdStyle}>Visual Review</td>
              <td style={tdStyle}>Language Review</td>
            </tr>
            <tr style={{ background: "#FAFAF8" }}>
              <td style={{ ...tdStyle, fontWeight: 700 }}>How</td>
              <td style={tdStyle}>Turn your phone over and play it back</td>
              <td style={tdStyle}>Watch on mute</td>
              <td style={tdStyle}>Read the words back</td>
            </tr>
            <tr>
              <td style={{ ...tdStyle, fontWeight: 700 }}>Ask yourself</td>
              <td style={tdStyle}>How am I using my voice? What's good? What's not as effective?</td>
              <td style={tdStyle}>What is my body language saying? Do I use my hands? Am I moving around?</td>
              <td style={tdStyle}>Are the words clear? Would a family reach out?</td>
            </tr>
          </tbody>
        </table>
      </div>

      <TextField dataKey="p2_partner_feedback" data={data} update={update}
        label="Pair up: give your phone to your partner and ask them to watch your video. Ask them for positive and constructive feedback:"
        rows={4} />
      <p style={{
        fontFamily: "'Source Sans 3', sans-serif", fontSize: 15,
        color: "#333", fontWeight: 600, lineHeight: 1.55, marginTop: 8,
      }}>
        Now re-record. Use all the feedback — your own review and your partner's — and record your introduction again.
      </p>
      <PracticeSummaryLink text="What I say about my practice" />
    </div>
  );
}

function Part3({ data, update }) {
  return (
    <div>
      <PartHeader
        overline="Part 3: Getting Found"
        title="Your Getting Found Plan"
        subtitle="There are families out there right now who need you and don't know you exist yet."
      />

      <SectionTitle>Create a one-shot video</SectionTitle>
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#666", lineHeight: 1.55, marginBottom: 8 }}>
        One of the facilitators will be recording you during the session. This footage will be given to you to create a one-shot video. All you need to do is come up with a short sentence to add to the screen — either from your head or using AI. A short sentence or a POV sentence.
      </p>
      <TextField dataKey="p3_screen_sentence" data={data} update={update}
        label="Your on-screen sentence:" rows={2} />

      <SectionTitle>Design your content series</SectionTitle>
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#666", lineHeight: 1.55, marginBottom: 8 }}>
        The best series live at the intersection of what you enjoy talking about and what your ideal family needs to hear. Think: what could you talk about for 5–10 episodes without running out of things to say?
      </p>
      <TextField dataKey="p3_series_name" data={data} update={update}
        label="Series name:" rows={1} />
      <TextField dataKey="p3_episodes_count" data={data} update={update}
        label="How many episodes?" rows={1} />
      <TextField dataKey="p3_episode_topics" data={data} update={update}
        label="Episode topics:" rows={4} />

      <SectionTitle>3 professionals you could introduce yourself to:</SectionTitle>
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, color: "#888", margin: "0 0 8px" }}>
        Actual names, not just 'midwives'. Who specifically?
      </p>
      <TextField dataKey="p3_pro1" data={data} update={update} label="1." rows={1} />
      <TextField dataKey="p3_pro2" data={data} update={update} label="2." rows={1} />
      <TextField dataKey="p3_pro3" data={data} update={update} label="3." rows={1} />
      <PracticeSummaryLink text="How families find me" />

      <div style={{ height: 1, background: "#E0DBD2", margin: "32px 0" }} />

      <PartHeader
        overline="Part 3: Getting Found"
        title="Building a Website with AI"
      />
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 8 }}>
        Two steps: first create a brief, then generate the site.
      </p>
      <SectionTitle>Step 1: Create your brief</SectionTitle>
      <AIPromptBox prompt={AI_PROMPTS.part3_brief} />

      <SectionTitle>Step 2: Generate the site</SectionTitle>
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#666", lineHeight: 1.55, marginBottom: 8 }}>
        Go to v0.dev (or Lovable, or Bolt). Paste in your brief. See what it produces.
      </p>
      <TextField dataKey="p3_website_notes" data={data} update={update}
        label="Notes on your generated website — what to keep, what to change:" rows={4} />
      <PracticeSummaryLink text="How families find me" />
    </div>
  );
}

function Part4({ data, update }) {
  return (
    <div>
      <PartHeader
        overline="Part 4: Turning Interest into Bookings"
        title="Your Enquiry Journey"
        subtitle="Someone found you. Now what?"
      />
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 16 }}>
        Map each step. What happens? What does the family receive? What do you need to have ready?
      </p>
      {[
        ["Enquiry comes in", "How quickly do you respond? What do you say?", "p4_enquiry"],
        ["Discovery call", "Where? How long? What do you ask? What do you share?", "p4_discovery"],
        ["Follow-up", "What do you send? When? How do you present pricing?", "p4_followup"],
        ["Contract + deposit", "Which tools? What's in the contract?", "p4_contract"],
        ["Confirmed", "What happens next? How do you stay connected before the birth?", "p4_confirmed"],
      ].map(([heading, hint, key]) => (
        <div key={key}>
          <SectionTitle>{heading}</SectionTitle>
          <TextField dataKey={key} data={data} update={update} hint={hint} rows={3} />
        </div>
      ))}

      <div style={{ height: 1, background: "#E0DBD2", margin: "28px 0" }} />

      <h2 style={{
        fontFamily: "'Lora', serif", fontSize: 22, fontWeight: 600,
        color: "#2A2A2A", margin: "0 0 8px",
      }}>Build Your Enquiry System with AI</h2>
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#666", lineHeight: 1.55, marginBottom: 4 }}>
        Use this prompt to generate a complete, personalised system:
      </p>
      <AIPromptBox prompt={AI_PROMPTS.part4} />
      <PracticeSummaryLink text="How I handle enquiries and onboard clients" />
    </div>
  );
}

function Part5({ data, update }) {
  const cells = [
    ["good_before", "good_during", "good_after"],
    ["better_before", "better_during", "better_after"],
    ["best_before", "best_during", "best_after"],
  ];
  const rowLabels = [
    ["Good", "(what you can confidently offer now)"],
    ["Better", "(with more intentionality)"],
    ["Best", "(no resource limitations)"],
  ];
  return (
    <div>
      <PartHeader
        overline="Part 5: Doing the Work and Leaving a Lasting Impression"
        title="Good, Better, Best"
        subtitle="The birth is one moment. The relationship is much longer."
      />
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 16 }}>
        Map out three levels of client experience using the Before / During / After framework.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table style={{
          width: "100%", borderCollapse: "collapse",
          fontFamily: "'Source Sans 3', sans-serif", fontSize: 14,
        }}>
          <thead>
            <tr style={{ background: "#F0ECE5" }}>
              <th style={thStyle}></th>
              <th style={{ ...thStyle, color: "#3FA47E" }}>Before</th>
              <th style={{ ...thStyle, color: "#3FA47E" }}>During</th>
              <th style={{ ...thStyle, color: "#3FA47E" }}>After</th>
            </tr>
          </thead>
          <tbody>
            {rowLabels.map(([label, sub], ri) => (
              <tr key={ri} style={{ background: ri % 2 === 1 ? "#FAFAF8" : "transparent" }}>
                <td style={{ ...tdStyle, fontWeight: 700, verticalAlign: "top", minWidth: 90 }}>
                  {label}<br />
                  <span style={{ fontWeight: 400, fontSize: 12, color: "#999" }}>{sub}</span>
                </td>
                {cells[ri].map((key, ci) => (
                  <td key={ci} style={{ ...tdStyle, padding: 4, verticalAlign: "top" }}>
                    <textarea
                      value={data[`p5_${key}`] || ""}
                      onChange={e => update(`p5_${key}`, e.target.value)}
                      rows={4}
                      style={{
                        width: "100%", boxSizing: "border-box",
                        fontFamily: "'Source Sans 3', sans-serif", fontSize: 13,
                        border: "1px solid #E0DBD2", borderRadius: 6,
                        padding: "8px 10px", resize: "vertical",
                        background: "#fff", outline: "none",
                      }}
                      onFocus={e => e.target.style.borderColor = "#3FA47E"}
                      onBlur={e => e.target.style.borderColor = "#E0DBD2"}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TextField dataKey="p5_testimonials" data={data} update={update}
        label="How and when will I ask for testimonials?"
        hint="When will you ask, and how? (written, video, or both)"
        rows={3} />
      <PracticeSummaryLink text="My service experience" />
    </div>
  );
}

function Part6({ data, update }) {
  const rows = [
    { label: "Monthly living costs", sub: "(rent, food, bills, transport)", example: "£2,200", key: "p6_living" },
    { label: "Monthly business costs", sub: "(insurance, training, marketing, phone)", example: "£400", key: "p6_business" },
    { label: "Total monthly costs", sub: "- other income", example: "£2,600", key: "p6_total", bold: true },
    { label: "Births per month", sub: "(realistic capacity)", example: "2", key: "p6_births" },
    { label: "Minimum per birth", sub: "(total costs ÷ births)", example: "£1,300", key: "p6_minimum", bold: true },
    { label: "Your actual price", sub: "(above your minimum)", example: "£1,800", key: "p6_price", bold: true },
  ];
  return (
    <div>
      <PartHeader
        overline="Part 6: Building a Practice That's Also a Business"
        title="Your Pricing and Finances"
        subtitle="You deserve to be paid well for this work."
      />
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 16 }}>
        Work through the calculation below. The example column shows how it works — fill in your own numbers.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table style={{
          width: "100%", borderCollapse: "collapse",
          fontFamily: "'Source Sans 3', sans-serif", fontSize: 14,
        }}>
          <thead>
            <tr style={{ background: "#F0ECE5" }}>
              <th style={thStyle}></th>
              <th style={{ ...thStyle, color: "#3FA47E", textAlign: "center" }}>Example</th>
              <th style={{ ...thStyle, color: "#3FA47E", textAlign: "center" }}>Your numbers</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{ background: i % 2 === 1 ? "#FAFAF8" : "transparent" }}>
                <td style={{ ...tdStyle, fontWeight: row.bold ? 700 : 400 }}>
                  {row.label}<br />
                  <span style={{ fontSize: 12, color: "#999", fontWeight: 400 }}>{row.sub}</span>
                </td>
                <td style={{ ...tdStyle, textAlign: "center", fontWeight: row.bold ? 700 : 400 }}>
                  {row.example}
                </td>
                <td style={{ ...tdStyle, padding: 4 }}>
                  <input
                    type="text"
                    value={data[row.key] || ""}
                    onChange={e => update(row.key, e.target.value)}
                    style={{
                      width: "100%", boxSizing: "border-box",
                      fontFamily: "'Source Sans 3', sans-serif", fontSize: 14,
                      border: "1px solid #E0DBD2", borderRadius: 6,
                      padding: "10px 12px", textAlign: "center",
                      background: "#fff", outline: "none",
                      fontWeight: row.bold ? 700 : 400,
                    }}
                    onFocus={e => e.target.style.borderColor = "#3FA47E"}
                    onBlur={e => e.target.style.borderColor = "#E0DBD2"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TextField dataKey="p6_included" data={data} update={update}
        label="What's included in my package:" rows={3} />
      <TextField dataKey="p6_extra" data={data} update={update}
        label="What's additional / extra:" rows={3} />
      <p style={{
        fontFamily: "'Source Sans 3', sans-serif", fontSize: 15,
        color: "#333", fontWeight: 700, lineHeight: 1.55, marginTop: 12,
      }}>
        Say your price out loud to the person next to you. No apologising.
      </p>
      <PracticeSummaryLink text="What I offer / What I charge" />
    </div>
  );
}

function Part7({ data, update }) {
  const cols = [
    ["Client work", "(if you have clients: what needs attention?)"],
    ["Being found", "(videos, emails, website, connections)"],
    ["Admin / Back office", "(tools, pricing, contracts, email, HMRC)"],
    ["Switching off", "(your boundary)"],
  ];
  const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"];
  return (
    <div>
      <PartHeader
        overline="Part 7: Your First 30 Days"
        title="Your First 30 Days"
      />
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 6 }}>
        Look back through your workbook. You've already built the pieces — now sequence them into a plan.
      </p>
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#666", lineHeight: 1.55, marginBottom: 16 }}>
        For each week, write 1–2 specific actions under each category.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table style={{
          width: "100%", borderCollapse: "collapse",
          fontFamily: "'Source Sans 3', sans-serif", fontSize: 13,
        }}>
          <thead>
            <tr style={{ background: "#F0ECE5" }}>
              <th style={{ ...thStyle, minWidth: 60 }}></th>
              {cols.map(([label, sub], i) => (
                <th key={i} style={{ ...thStyle, color: "#3FA47E", fontSize: 12 }}>
                  {label}<br />
                  <span style={{ fontWeight: 400, fontSize: 10, color: "#999" }}>{sub}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, wi) => (
              <tr key={wi} style={{ background: wi % 2 === 1 ? "#FAFAF8" : "transparent" }}>
                <td style={{ ...tdStyle, fontWeight: 700, fontSize: 13 }}>{week}</td>
                {cols.map(([,], ci) => {
                  const key = `p7_w${wi + 1}_c${ci + 1}`;
                  return (
                    <td key={ci} style={{ ...tdStyle, padding: 4 }}>
                      <textarea
                        value={data[key] || ""}
                        onChange={e => update(key, e.target.value)}
                        rows={3}
                        style={{
                          width: "100%", boxSizing: "border-box",
                          fontFamily: "'Source Sans 3', sans-serif", fontSize: 12,
                          border: "1px solid #E0DBD2", borderRadius: 6,
                          padding: "6px 8px", resize: "vertical",
                          background: "#fff", outline: "none",
                        }}
                        onFocus={e => e.target.style.borderColor = "#3FA47E"}
                        onBlur={e => e.target.style.borderColor = "#E0DBD2"}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TextField dataKey="p7_boundary" data={data} update={update}
        label="My switching-off boundary:" rows={2} />
      <PracticeSummaryLink text="My first 30 days" />
    </div>
  );
}

function SummaryPart({ data }) {
  const fields = [
    ["Who I am for", ["p1_ideal_family", "p1_why_you"]],
    ["What I say about my practice", ["p2_why", "p2_who", "p2_what"]],
    ["What I offer and what I charge", ["p6_included", "p6_price"]],
    ["How families find me", ["p3_series_name", "p3_pro1", "p3_pro2", "p3_pro3"]],
    ["How I handle enquiries and onboard clients", ["p4_enquiry", "p4_discovery", "p4_followup"]],
    ["My service experience", ["p5_good_before", "p5_good_during", "p5_good_after"]],
    ["My first 30 days — week 1 priorities", ["p7_w1_c1", "p7_w1_c2", "p7_w1_c3"]],
  ];

  const getSummaryText = (keys) => {
    return keys.map(k => data[k] || "").filter(Boolean).join("\n\n");
  };

  const allText = fields.map(([label, keys]) => {
    const content = getSummaryText(keys);
    return `${label}\n${"—".repeat(30)}\n${content || "(not yet completed)"}\n`;
  }).join("\n\n");

  const [copied, setCopied] = useState(false);
  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(allText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div>
      <PartHeader
        overline="Your One-Page Practice Summary"
        title="The One-Person Business Masterclass"
      />
      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 20 }}>
        Pull together everything you've worked on today. This is your plan.
      </p>

      {fields.map(([label, keys], i) => {
        const content = getSummaryText(keys);
        return (
          <div key={i} style={{
            background: "#F8F6F2", borderRadius: 12,
            padding: "16px 20px", marginBottom: 12,
          }}>
            <div style={{
              fontFamily: "'Source Sans 3', sans-serif", fontSize: 13,
              fontWeight: 700, color: "#3FA47E", marginBottom: 6,
            }}>{label}</div>
            <p style={{
              fontFamily: "'Source Sans 3', sans-serif", fontSize: 14,
              color: content ? "#333" : "#BBB",
              whiteSpace: "pre-wrap", lineHeight: 1.55, margin: 0,
            }}>
              {content || "Not yet completed — go back and fill in the relevant exercise."}
            </p>
          </div>
        );
      })}

      <div style={{ marginTop: 24 }}>
        <div style={{
          fontFamily: "'Source Sans 3', sans-serif", fontSize: 15,
          fontWeight: 700, color: "#333", marginBottom: 10,
        }}>Three things I'm doing this week:</div>
        {[1, 2, 3].map(n => (
          <div key={n} style={{
            background: "#F8F6F2", borderRadius: 10,
            padding: "12px 16px", marginBottom: 8,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{
              fontFamily: "'Lora', serif", fontSize: 18,
              fontWeight: 700, color: "#3FA47E", flexShrink: 0,
            }}>{n}.</span>
            <span style={{
              fontFamily: "'Source Sans 3', sans-serif", fontSize: 14,
              color: data[`p7_w1_c${n}`] ? "#333" : "#BBB",
            }}>
              {data[`p7_w1_c${n}`] || "..."}
            </span>
          </div>
        ))}
      </div>

      <button onClick={handleCopyAll} style={{
        marginTop: 20, width: "100%",
        background: copied ? "#358C6B" : "#3FA47E", color: "#fff",
        border: "none", borderRadius: 10,
        padding: "14px 24px",
        fontFamily: "'Source Sans 3', sans-serif",
        fontSize: 15, fontWeight: 600,
        cursor: "pointer",
        transition: "background 0.2s",
      }}
        onMouseEnter={e => { if (!copied) e.target.style.background = "#358C6B"; }}
        onMouseLeave={e => { if (!copied) e.target.style.background = "#3FA47E"; }}
      >
        {copied ? "Copied to clipboard ✓" : "Copy entire summary to clipboard"}
      </button>
    </div>
  );
}

/* ─── MAIN APP ─── */
export default function App() {
  const [activePart, setActivePart] = useState("welcome");
  const [data, update] = useLocalData();
  const [menuOpen, setMenuOpen] = useState(false);
  const contentRef = useRef(null);

  const navigate = (id) => {
    setActivePart(id);
    setMenuOpen(false);
    if (contentRef.current) contentRef.current.scrollTo(0, 0);
  };

  const currentIdx = PARTS.findIndex(p => p.id === activePart);
  const prevPart = currentIdx > 0 ? PARTS[currentIdx - 1] : null;
  const nextPart = currentIdx < PARTS.length - 1 ? PARTS[currentIdx + 1] : null;

  const renderPart = () => {
    switch (activePart) {
      case "welcome": return <WelcomePart />;
      case "part1": return <Part1 data={data} update={update} />;
      case "part2": return <Part2 data={data} update={update} />;
      case "part3": return <Part3 data={data} update={update} />;
      case "part4": return <Part4 data={data} update={update} />;
      case "part5": return <Part5 data={data} update={update} />;
      case "part6": return <Part6 data={data} update={update} />;
      case "part7": return <Part7 data={data} update={update} />;
      case "summary": return <SummaryPart data={data} />;
      default: return null;
    }
  };

  const filledCount = Object.values(data).filter(v => v && v.trim()).length;

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #EDE8E0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #D5CFC5; border-radius: 3px; }
        textarea:focus, input:focus { border-color: #3FA47E !important; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div style={{
        display: "flex", flexDirection: "column",
        height: "100vh", width: "100%",
        background: "#EDE8E0",
        fontFamily: "'Source Sans 3', sans-serif",
      }}>
        {/* HEADER */}
        <header style={{
          background: "#E6E1D8",
          borderBottom: "1px solid #DDD8CF",
          padding: "0 20px", height: 56, flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setMenuOpen(!menuOpen)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: 22, color: "#3FA47E", padding: 4, display: "flex",
              alignItems: "center", lineHeight: 1,
            }}>
              {menuOpen ? "✕" : "☰"}
            </button>
            <span style={{
              fontFamily: "'Lora', serif", fontSize: 16,
              fontWeight: 600, color: "#2A2A2A",
            }}>Practice Workbook</span>
          </div>
          <div style={{
            fontSize: 12, color: "#999",
            fontFamily: "'Source Sans 3', sans-serif",
          }}>
            {filledCount > 0 && `${filledCount} fields saved`}
          </div>
        </header>

        <div style={{ display: "flex", flex: 1, overflow: "hidden", position: "relative" }}>
          {/* SIDEBAR / MOBILE MENU */}
          <nav style={{
            position: "absolute",
            top: 0, left: 0, bottom: 0,
            width: 220, background: "#E6E1D8",
            borderRight: "1px solid #DDD8CF",
            zIndex: 100,
            transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
            transition: "transform 0.25s ease",
            overflowY: "auto",
            padding: "16px 0",
          }}>
            {PARTS.map(part => {
              const isActive = part.id === activePart;
              return (
                <button key={part.id} onClick={() => navigate(part.id)} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  width: "100%", padding: "11px 20px",
                  background: isActive ? "#3FA47E" : "transparent",
                  border: "none", cursor: "pointer",
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 14, fontWeight: isActive ? 700 : 400,
                  color: isActive ? "#fff" : "#555",
                  textAlign: "left",
                  transition: "all 0.15s",
                  borderRadius: 0,
                }}>
                  <span style={{
                    width: 26, height: 26, borderRadius: "50%",
                    background: isActive ? "rgba(255,255,255,0.2)" : "#DDD8CF",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700,
                    color: isActive ? "#fff" : "#888",
                    flexShrink: 0,
                  }}>{part.icon}</span>
                  {part.label}
                </button>
              );
            })}
          </nav>

          {/* Overlay */}
          {menuOpen && (
            <div onClick={() => setMenuOpen(false)} style={{
              position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
              background: "rgba(0,0,0,0.15)", zIndex: 50,
            }} />
          )}

          {/* CONTENT */}
          <main ref={contentRef} style={{
            flex: 1, overflowY: "auto",
            padding: "32px 24px 100px",
            display: "flex", justifyContent: "center",
          }}>
            <div style={{
              maxWidth: 680, width: "100%",
              animation: "fadeIn 0.3s ease",
            }} key={activePart}>
              {renderPart()}

              {/* PREV / NEXT NAV */}
              <div style={{
                display: "flex", justifyContent: "space-between",
                marginTop: 40, paddingTop: 20,
                borderTop: "1px solid #E0DBD2",
                gap: 12,
              }}>
                {prevPart ? (
                  <button onClick={() => navigate(prevPart.id)} style={{
                    background: "none", border: "1.5px solid #DDD8CF",
                    borderRadius: 10, padding: "10px 18px",
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: 13, color: "#888", cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                    onMouseEnter={e => { e.target.style.borderColor = "#3FA47E"; e.target.style.color = "#3FA47E"; }}
                    onMouseLeave={e => { e.target.style.borderColor = "#DDD8CF"; e.target.style.color = "#888"; }}
                  >
                    ← {prevPart.label}
                  </button>
                ) : <div />}
                {nextPart ? (
                  <button onClick={() => navigate(nextPart.id)} style={{
                    background: "#3FA47E", border: "none",
                    borderRadius: 10, padding: "10px 22px",
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: 13, fontWeight: 600, color: "#fff",
                    cursor: "pointer", transition: "background 0.15s",
                  }}
                    onMouseEnter={e => e.target.style.background = "#358C6B"}
                    onMouseLeave={e => e.target.style.background = "#3FA47E"}
                  >
                    {nextPart.label} →
                  </button>
                ) : <div />}
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
