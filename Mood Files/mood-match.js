/* ==========================================
   MOOD MATCH PAGE SCRIPT
   Handles mood selection and recommendations.
   (Theme toggle, mobile menu and toast are still
   handled by the shared ../script.js)
   ========================================== */

(function () {
  "use strict";

  // Mood data: edit names, artists and descriptions here
  const moodData = {
    night: {
      name: "Midnight",
      hint: "Moody, cinematic and reflective",
      artists: ["The Weeknd", "Joji"],
      desc: "For quiet rides, city lights, and thoughts after midnight."
    },
    love: {
      name: "In Love",
      hint: "Warm, romantic and heartfelt",
      artists: ["Laufey", "Taylor Swift", "Arthur Nery"],
      desc: "For soft moments, butterflies, and feelings you want to keep."
    },
    energy: {
      name: "Good Vibes",
      hint: "Bright, playful and energetic",
      artists: ["Bruno Mars", "Taylor Swift"],
      desc: "For a little confidence boost and a brighter day."
    },
    focus: {
      name: "Focus Mode",
      hint: "Steady, calm and intentional",
      artists: ["Laufey", "Joji"],
      desc: "For study sessions, creative work, and getting into your zone."
    },
    calm: {
      name: "Unwind",
      hint: "Gentle, nostalgic and peaceful",
      artists: ["Laufey", "December Avenue"],
      desc: "For slow mornings, quiet breaks, and a softer pace."
    }
  };

  const buttons = document.querySelectorAll("[data-mood]");
  const result = document.getElementById("moodResult");
  if (!buttons.length || !result) return;

  function showMood(button) {
    const item = moodData[button.dataset.mood];
    if (!item) return;

    buttons.forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");

    result.replaceChildren();

    const eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = "YOUR LISTENING MATCH";

    const heading = document.createElement("h2");
    heading.textContent = item.name;

    const description = document.createElement("p");
    description.className = "muted";
    description.textContent = item.desc;

    const artists = document.createElement("p");
    artists.textContent = "Try listening to: " + item.artists.join(" · ");

    const hint = document.createElement("p");
    hint.className = "muted";
    hint.textContent = item.hint;

    const link = document.createElement("a");
    link.className = "btn primary";
    link.href = "../artist.html";
    link.textContent = "EXPLORE ARTISTS ↗";

    result.append(eyebrow, heading, description, artists, hint, link);
  }

  buttons.forEach(button => button.addEventListener("click", () => showMood(button)));

  // Bonus: links like mood-match.html#mood-love (from the homepage) auto-select that mood
  const fromLink = location.hash ? document.querySelector(location.hash + "[data-mood]") : null;
  if (fromLink) showMood(fromLink);
})();
