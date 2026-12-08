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

  function celebrate() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var canvas = document.createElement("canvas");
    canvas.className = "popper";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = window.innerWidth;
    var height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    var colors = ["#6e2a38", "#a68558", "#f4efe6", "#c4a574", "#ead9c6", "#8f3d4e", "#f7f3ec", "#d4b483"];
    var pieces = [];

    function burst(x, y, angle, spread, count, speed) {
      var i;
      for (i = 0; i < count; i += 1) {
        var a = angle + (Math.random() - 0.5) * spread;
        var s = speed * (0.55 + Math.random() * 0.75);
        pieces.push({
          x: x,
          y: y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          w: 5 + Math.random() * 8,
          h: 9 + Math.random() * 10,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.28,
          color: colors[(Math.random() * colors.length) | 0],
          shape: Math.random() < 0.18 ? "dot" : "ribbon"
        });
      }
    }

    burst(width * 0.2, height * 0.64, -2.05, 1.05, 52, 12);
    burst(width * 0.8, height * 0.64, -1.09, 1.05, 52, 12);
    burst(width * 0.5, height * 0.5, -Math.PI / 2, 2.05, 36, 9);

    var start = 0;
    var duration = 2400;
    var frameId = 0;

    function frame(now) {
      if (!start) start = now;
      var t = (now - start) / duration;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      var i;
      for (i = 0; i < pieces.length; i += 1) {
        var p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.992;
        p.rot += p.vr;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - t * 1.08);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "dot") {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.32, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * 0.5);
        }
        ctx.restore();
      }
      if (t < 1) frameId = window.requestAnimationFrame(frame);
      else canvas.remove();
    }

    frameId = window.requestAnimationFrame(frame);
    window.setTimeout(function () {
      window.cancelAnimationFrame(frameId);
      if (canvas.parentNode) canvas.remove();
    }, duration + 400);
  }

  if (enterButton) {
    enterButton.addEventListener("click", function () {
      if (enterButton.disabled) return;
      enterButton.disabled = true;
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var saveData = navigator.connection && navigator.connection.saveData;
      celebrate();
      if (music) {
        music.volume = 0.46;
        var started = music.play();
        setMusicUi(true);
        if (sound) sound.hidden = false;
        if (started && started.then) {
          started.then(function () { setMusicUi(true); }).catch(function () { setMusicUi(false); });
        }
      }

      function openInvitation() {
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
      }

      if (reduceMotion) openInvitation();
      else window.setTimeout(openInvitation, 1100);
    });
  }

  var viewersCount = document.getElementById("viewers-count");
  if (viewersCount) {
    var viewers = 6 + Math.floor(Math.random() * 8);
    viewersCount.textContent = String(viewers);

    function nudgeViewers() {
      var step = Math.random() < 0.72 ? 1 : 2;
      if (Math.random() < 0.5) step = -step;
      var next = viewers + step;
      if (next < 4) next = viewers + 1;
      if (next > 18) next = viewers - 1;
      if (next !== viewers) {
        viewers = next;
        viewersCount.textContent = String(viewers);
        viewersCount.classList.remove("is-changing");
        void viewersCount.offsetWidth;
        viewersCount.classList.add("is-changing");
      }
      window.setTimeout(nudgeViewers, 900 + Math.random() * 1100);
    }

    window.setTimeout(nudgeViewers, 800);
  }
})();
