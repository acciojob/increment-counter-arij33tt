//your JS code here. If required.
let countEle = document.getElementById("counter");
let button = document.getElementById("incrementBtn");
let count =0;
button.addEventListener("click",()=>{
	count++;
		countEle.innerText=count;
})