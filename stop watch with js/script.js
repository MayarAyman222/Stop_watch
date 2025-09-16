let hours=0;
let min=0;
let sec=0;
let displayTime=document.getElementById("display");
let timer=null;
function stopwatch(){
    sec++
    if(sec>=60){
        sec=0;
        min++;
    }
    if(min>=60){
        min=0;
        hours++;
    }

let h, m, s;
if(hours<10){
     h= "0"+" "+ hours;}
    else 
   {h = hours;

   }


if(min<10){
     m= "0"+" "+min;
}
  else 
   {m = minutes;

   }

if(sec<10){
     s= "0"+" "+sec;
}
  else 
   {s= sec;

   }
 displayTime.textContent = `${h}:${m}:${s}`; 
}
function startTimer(){
if(timer!=null){
    return;
}
timer=setInterval(stopwatch,1000);
}
 function pauseTimer(){
clearInterval(timer);

}
 function resetTimer(){
pauseTimer();
sec=0; min=0; hours=0;
displayTime.textContent="00:00:00";
}