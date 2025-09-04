const clock = document.getElementById("clock");
const hours = document.getElementById("hours");
const minutes =  document.getElementById("minutes");
const seconds = document.getElementById("seconds");



function digitalClock(){
    const time = new Date;

    let hr = time.getHours();
    let min = time.getMinutes();
    let sec = time.getSeconds();
    let suffix = "AM";

    const suffixEle = document.getElementById("suffix");

    if (hr >= 12) {
        suffix = "PM";
    }
    if (hr > 12) {
        hr = hr - 12;   
    }
    if (hr === 0) {
        hr = 12;       
    }

    hr = String(hr).padStart(2,"0");
    min = String(min).padStart(2,"0");
    sec = String(sec).padStart(2,"0");

    hours.innerText = hr;
    minutes.innerText = min;
    seconds.innerText = sec;
    suffixEle.innerText = suffix;
    

}
digitalClock();
setInterval(digitalClock, 1000);


