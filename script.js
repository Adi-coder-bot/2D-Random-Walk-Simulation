document.addEventListener("DOMContentLoaded", ()=>{
    let walker = document.getElementById("walker");
    let headerheight = document.querySelector("header").getBoundingClientRect();
    
    function move(){
        let rect = walker.getBoundingClientRect();
        let r = Math.random();

        if (r >= 0 && r <0.25){
            walker.style.left = `${rect.left - 50}px`;

        }
        else if (r >= 0.25 && r < 0.5){
            walker.style.left = `${rect.left + 50}px`;
        }
        else if (r >= 0.5 && r < 0.75){
            walker.style.top = `${(rect.top - headerheight.height) - 55}px`;
        }
        else{
            walker.style.top = `${(rect.top - headerheight.height) + 55}px`;
        }
    }

    setInterval(move, 1000);
});