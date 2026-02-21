let milSec=0;
let sec=0;
let min=0;
let refElem=document.getElementById("ref");let interval=null;
let flag=false;


function start(){
    if(flag==true){
        return;
    }
    flag=true;
    interval=setInterval(timer,100);
    function timer(){
        milSec+=100;
        if(milSec>=1000){
            sec++;
            milSec=0;
        }
        if(sec>=60){
            min++;
            sec=0;
            milSec=0;
        }
        let secZero=sec>9?"":"0";
        let minZero=min>9?"":"0";
        refElem.innerText=`${minZero}${min} : ${secZero}${sec} : ${milSec}`
    }
}


function pause() {
    clearInterval(interval);
    flag=false;
}


function reset() {
    clearInterval(interval);
    milSec=0;
    sec=0;
    min=0;
    refElem.innerText = `00 : 00 : 000`;
    flag=false;
}