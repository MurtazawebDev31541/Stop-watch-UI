hour = 0;
min = 0;
sec = 0;
msec = 0;
var interval;
var hourheading = document.getElementById("hour");
var minheading = document.getElementById("min");
var secheading = document.getElementById("sec");
var msecheading = document.getElementById("msec");

function starttimer() {
  msec++;
  msecheading.innerHTML = msec;
  if (msec >= 100) {
    sec++;
    secheading.innerHTML = sec;
    msec = 0;
  } else if (sec >= 60) {
    min++;
    minheading.innerHTML = min;
    sec = 0;
  } else if (min >= 60) {
    hour++;
    hourheading.innerHTML = hour;
    min = 0;
  }
}

function start() {
  interval = setInterval(starttimer, 10);
}
function Stop() {
  clearInterval(interval);
}
function Reset() {
  hour = 0;
  min = 0;
  sec = 0;
  msec = 0;
  msecheading.innerHTML = msec;
  secheading.innerHTML = sec;
  minheading.innerHTML = min;
  hourheading.innerHTML = hour;
}
