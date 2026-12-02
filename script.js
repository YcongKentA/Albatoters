(function () {
  "use strict";
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("albatoters-theme");
  if (savedTheme === "light") root.classList.add("light");

  const themeButton = document.getElementById("themeToggle");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      root.classList.toggle("light");
      localStorage.setItem("albatoters-theme", root.classList.contains("light") ? "light" : "dark");
    });
  }

  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("siteNav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
    });
  }

  const toast = document.getElementById("toast");
  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // Mood recommendations
  const moodData = document.getElementById("moodData");
  if (moodData) {
    try {
      const data = JSON.parse(moodData.textContent);
      document.querySelectorAll("[data-mood]").forEach(button => {
        button.addEventListener("click", () => {
          document.querySelectorAll("[data-mood]").forEach(item => item.classList.remove("selected"));
          button.classList.add("selected");
          const item = data[button.dataset.mood];
          const result = document.getElementById("moodResult");
          if (!item || !result) return;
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
          link.href = "artist.html";
          link.textContent = "EXPLORE ARTISTS ↗";
          result.append(eyebrow, heading, description, artists, hint, link);
        });
      });
    } catch (error) {
      console.warn("Mood data could not be loaded.", error);
    }
  }

  // Artist search works with both the home-page cards and the full artist library.
  const search = document.getElementById("artistSearch");
  if (search) {
    const cards = [...document.querySelectorAll("#artistGrid .artist-card, #artistGrid .artist-feature")];
    const count = document.getElementById("artistCount");
    const empty = document.getElementById("artistEmpty");
    const filter = () => {
      const term = search.value.trim().toLowerCase();
      let shown = 0;
      cards.forEach(card => {
        const haystack = (card.dataset.artist || card.textContent).toLowerCase();
        const match = haystack.includes(term);
        card.classList.toggle("hidden", !match);
        if (match) shown++;
      });
      if (count) count.textContent = shown + " artist" + (shown === 1 ? "" : "s") + " · " + shown + " sound station" + (shown === 1 ? "" : "s");
      if (empty) empty.classList.toggle("hidden", shown !== 0);
    };
    search.addEventListener("input", filter);
  }

  // Music story category filters
  const chips = [...document.querySelectorAll("[data-filter]")];
  if (chips.length) {
    const cards = [...document.querySelectorAll("#storyGrid .story-card")];
    const empty = document.getElementById("storyEmpty");
    chips.forEach(chip => chip.addEventListener("click", () => {
      chips.forEach(item => item.classList.remove("active"));
      chip.classList.add("active");
      let shown = 0;
      cards.forEach(card => {
        const category = (card.dataset.category || "").toLowerCase();
        const requested = chip.dataset.filter.toLowerCase();
        const match = requested === "all" || category.includes(requested);
        card.classList.toggle("hidden", !match);
        if (match) shown++;
      });
      if (empty) empty.classList.toggle("hidden", shown !== 0);
    }));
  }

  // Personal listening journal (saved only in this browser)
  const journalForm = document.getElementById("journalForm");
  const entriesBox = document.getElementById("journalEntries");
  if (journalForm && entriesBox) {
    const key = "albatoters-journal-v1";
    const load = () => {
      try { return JSON.parse(localStorage.getItem(key) || "[]"); }
      catch (error) { return []; }
    };
    const render = () => {
      const entries = load();
      entriesBox.replaceChildren();
      const heading = document.createElement("h3");
      heading.className = "journal-heading";
      heading.textContent = "Saved entries (" + entries.length + ")";
      entriesBox.append(heading);
      if (!entries.length) {
        const empty = document.createElement("div");
        empty.className = "empty";
        empty.textContent = "Your journal is empty. Save your first listening memory above.";
        entriesBox.append(empty);
        return;
      }
      entries.forEach((entry, index) => {
        const article = document.createElement("article");
        article.className = "entry";
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Delete";
        remove.addEventListener("click", () => {
          const list = load();
          list.splice(index, 1);
          localStorage.setItem(key, JSON.stringify(list));
          render();
        });
        const title = document.createElement("h4");
        title.textContent = entry.title;
        const meta = document.createElement("small");
        meta.className = "muted";
        meta.textContent = [entry.artist, entry.mood, entry.date].join(" · ");
        const note = document.createElement("p");
        note.textContent = entry.note;
        article.append(remove, title, meta, note);
        entriesBox.append(article);
      });
    };
    journalForm.addEventListener("submit", event => {
      event.preventDefault();
      const list = load();
      list.unshift({
        title: document.getElementById("journalTitle").value.trim(),
        artist: document.getElementById("journalArtist").value.trim(),
        mood: document.getElementById("journalMood").value,
        note: document.getElementById("journalNote").value.trim(),
        date: new Date().toLocaleDateString()
      });
      localStorage.setItem(key, JSON.stringify(list));
      journalForm.reset();
      const message = document.getElementById("journalMessage");
      if (message) message.textContent = "Your listening memory has been saved in this browser.";
      render();
    });
    render();
  }

  // Contact form prepares a message; it does not pretend to send email.
  const contact = document.getElementById("contactForm");
  if (contact) {
    contact.addEventListener("submit", async event => {
      event.preventDefault();
      const message = [
        "ALBATOTERS CONTACT MESSAGE",
        "Name: " + document.getElementById("contactName").value.trim(),
        "Email: " + document.getElementById("contactEmail").value.trim(),
        "Subject: " + document.getElementById("contactSubject").value.trim(),
        "",
        document.getElementById("contactMessage").value.trim()
      ].join("\n");
      const status = document.getElementById("contactMessageStatus");
      let output = document.getElementById("preparedMessage");
      if (!output) {
        output = document.createElement("textarea");
        output.id = "preparedMessage";
        output.className = "field";
        output.readOnly = true;
        output.rows = 7;
        output.style.marginTop = "12px";
        contact.append(output);
      }
      output.value = message;
      try {
        await navigator.clipboard.writeText(message);
        if (status) status.textContent = "Your message is copied. Paste it into your email or messaging app to send it.";
      } catch (error) {
        if (status) status.textContent = "Your message is ready below. Copy it and paste it into your email or messaging app.";
      }
    });
  }
})();
