(function () {
  var target = new Date("2027-01-03T10:30:00+05:30").getTime();
  var countdown = document.getElementById("countdown");
  var fallback = document.getElementById("count-fallback");
  var note = document.getElementById("count-note");
  var days = document.getElementById("days");
  var hours = document.getElementById("hours");
  var minutes = document.getElementById("minutes");
  var seconds = document.getElementById("seconds");

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function istDate(date) {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(date);
  }

  function showMessage(message) {
    if (countdown) countdown.hidden = true;
    if (fallback) fallback.hidden = true;
    if (note) {
      note.hidden = false;
      note.textContent = message;
    }
  }

  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      var onTheDay = istDate(new Date()) === "2027-01-03";
      showMessage(onTheDay ? "Today is the day." : "With gratitude — 3 January 2027.");
      return;
    }

    if (fallback) fallback.hidden = true;
    if (countdown) countdown.hidden = false;

    var total = Math.floor(diff / 1000);
    days.textContent = String(Math.floor(total / 86400));
    hours.textContent = pad(Math.floor(total / 3600) % 24);
    minutes.textContent = pad(Math.floor(total / 60) % 60);
    seconds.textContent = pad(total % 60);
    window.setTimeout(tick, 1000 - (Date.now() % 1000));
  }

  if (countdown && days && hours && minutes && seconds) tick();

  var revealNodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealNodes.forEach(function (el) { observer.observe(el); });
  }

  var whatsapp = document.getElementById("whatsapp");
  if (whatsapp && window.location.protocol !== "file:") {
    var shareText = [
      "You're invited to the wedding of Jomy & Merin",
      "Sunday, 3 January 2027",
      "Ceremony 10:30 AM · Mar Bahanan Orthodox Church, Vadayaparambu",
      "Reception 12:00 PM · Parish Hall",
      "",
      window.location.href
    ].join("\n");
    whatsapp.href = "https://wa.me/?text=" + encodeURIComponent(shareText);
  }

  var toast = document.getElementById("toast");
  var toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  var copyButton = document.getElementById("copy");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      if (!(navigator.clipboard && window.isSecureContext)) {
        showToast("Copy the link from the address bar");
        return;
      }
      navigator.clipboard.writeText(window.location.href).then(function () {
        showToast("Link copied");
      }).catch(function () {
        showToast("Copy the link from the address bar");
      });
    });
  }

  var enterButton = document.getElementById("enter");
  var gate = document.getElementById("gate");
  var film = document.getElementById("film");
  var video = document.getElementById("film-video");
  var music = document.getElementById("music");
  var sound = document.getElementById("sound");
  var details = document.getElementById("details");
  var clips = ["media/rings.mp4", "media/flowers.mp4", "media/table.mp4"];
  var clipIndex = 0;
  var filmFinished = false;
  var filmStarted = false;
  var advancing = false;
  var safetyTimer = 0;

  function setMusicUi(playing) {
    if (!sound) return;
    sound.setAttribute("aria-pressed", playing ? "true" : "false");
    sound.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    var onIcon = sound.querySelector(".sound-on");
    var offIcon = sound.querySelector(".sound-off");
    if (onIcon) onIcon.hidden = !playing;
    if (offIcon) offIcon.hidden = playing;
  }

  function showDetails() {
    if (filmFinished) return;
    filmFinished = true;
    window.clearTimeout(safetyTimer);
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    if (film) film.hidden = true;
    if (gate) gate.hidden = true;
    document.body.classList.remove("is-intro");
    if (details) details.hidden = false;
    window.scrollTo(0, 0);
    window.requestAnimationFrame(function () {
      document.querySelectorAll(".reveal").forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) el.classList.add("is-in");
      });
    });
  }

  function playClip() {
    if (!video || filmFinished) return;
    if (clipIndex >= clips.length) {
      showDetails();
      return;
    }
    advancing = true;
    video.src = clips[clipIndex];
    var attempt = video.play();
    if (attempt && attempt.then) {
      attempt.then(function () {
        advancing = false;
      }).catch(function () {
        advancing = false;
        nextClip();
      });
    } else {
      advancing = false;
    }
  }

  function nextClip() {
    if (!filmStarted || filmFinished || advancing) return;
    advancing = true;
    clipIndex += 1;
    advancing = false;
    playClip();
  }

  if (video) {
    video.addEventListener("ended", nextClip);
    video.addEventListener("error", nextClip);
    video.addEventListener("timeupdate", function () {
      if (video.currentTime >= 5) nextClip();
    });
  }

  var skip = document.getElementById("skip");
  if (skip) skip.addEventListener("click", showDetails);

  if (sound && music) {
    sound.addEventListener("click", function () {
      if (music.paused) {
        var attempt = music.play();
        if (attempt && attempt.then) {
          attempt.then(function () { setMusicUi(true); }).catch(function () { setMusicUi(false); });
        }
      } else {
        music.pause();
        setMusicUi(false);
      }
    });
  }

  if (enterButton) {
    enterButton.addEventListener("click", function () {
      if (enterButton.disabled) return;
      enterButton.disabled = true;
      if (music) {
        music.volume = 0.46;
        var started = music.play();
        setMusicUi(true);
        if (sound) sound.hidden = false;
        if (started && started.then) {
          started.then(function () { setMusicUi(true); }).catch(function () { setMusicUi(false); });
        }
      }

      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var saveData = navigator.connection && navigator.connection.saveData;
      if (reduceMotion || saveData || !video) {
        showDetails();
        return;
      }

      if (film) film.hidden = false;
      filmStarted = true;
      playClip();
      safetyTimer = window.setTimeout(showDetails, 28000);
      if (gate) {
        gate.classList.add("is-leaving");
        window.setTimeout(function () {
          if (!filmFinished && gate) gate.hidden = true;
        }, 560);
      }
    });
  }
})();
