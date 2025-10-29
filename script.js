let count=0;
let counter=document.getElementById("count");

function increment(){
   count=count+1;
   counter.innerText=count;
   console.log(count);
}
function decrement(){
    if(count>=1){
        count=count-1;
    counter.innerText=count;
    console.log(count);
    }
    
}
function reset(){
    count=0;
    counter.innerText=count;
    console.log(count);
}
