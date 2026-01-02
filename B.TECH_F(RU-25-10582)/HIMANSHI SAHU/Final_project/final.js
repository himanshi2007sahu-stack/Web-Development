let interval;
let targetTime;
let totalDuration;

function start() {
  const input = document.getElementById("datetime").value;
  if (!input) return alert("Select date & time");

  targetTime = new Date(input).getTime();
  totalDuration = targetTime - Date.now();

  clearInterval(interval);
  interval = setInterval(update, 1000);
}

function update() {
  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    clearInterval(interval);
    setZero();
    updateSand(0);
    document.getElementById("msg").innerText = "🌌 Time vanished into space...";
    return;
  }

  const progress = diff / totalDuration;
  updateSand(progress);

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  days.innerText = format(d);
  hours.innerText = format(h);
  minutes.innerText = format(m);
  seconds.innerText = format(s);
}

function updateSand(progress) {
  document.querySelector(".sand-top").style.height = `${progress * 100}%`;
  document.querySelector(".sand-bottom").style.height = `${(1 - progress) * 100}%`;
}

function reset() {
  clearInterval(interval);
  document.getElementById("datetime").value = "";
  document.getElementById("msg").innerText = "";
  setZero();
  updateSand(1);
}

function setZero() {
  days.innerText = hours.innerText = minutes.innerText = seconds.innerText = "00";
}

function format(v) {
  return v < 10 ? "0" + v : v;
}
