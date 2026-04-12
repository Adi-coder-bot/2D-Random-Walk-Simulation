document.addEventListener("DOMContentLoaded", ()=>{
    let cp =  document.querySelector("header div");
    let panel = document.querySelector("#panel");
    cp.addEventListener("click", ()=>{
        if (getComputedStyle(panel).visibility === "hidden") {
            panel.style.transition = "visibility 300ms ease, opacity 300ms ease, height 500ms ease-in-out";
            panel.style.visibility = "visible";
            panel.style.opacity = 1;
            panel.style.height = "35%";
        }
        else{
            panel.style.transition = "visibility 300ms ease 200ms, opacity 300ms ease 200ms, height 500ms ease-in-out";
            panel.style.visibility = "hidden";
            panel.style.opacity = 0;
            panel.style.height = "0%";
        }
    });
    
    document.querySelector("body").addEventListener("click", (element)=>{
        if (!(panel.contains(element.target) || (element.target === cp))) {
            panel.style.transition = "visibility 300ms ease 300ms, opacity 300ms ease 300ms, height 300ms ease-in-out";
            panel.style.visibility = "hidden";
            panel.style.opacity = 0;
            panel.style.height = "0%";
        }
    });

    let main = document.querySelector("main");
    let canvas = document.querySelector("main canvas");
    let cc = canvas.getContext("2d");
    let variable = 0;
    if (main.offsetHeight <= main.offsetWidth) {
        variable = main.offsetHeight;
    }
    else{
        variable = main.offsetWidth;
    }
    
    canvas.height = variable;
    canvas.width = variable;
    let X = canvas.width/2;
    let Y = canvas.height/2;
    
    let paused = false;
    let pp = document.querySelector(".pp");
    pp.addEventListener("click", ()=>{
        if (pp.textContent === "Pause") {
            pp.textContent = "Play";
            paused = true;
        }
        else{
            pp.textContent = "Pause";
            paused = false;
        }
    });
    
    setInterval(() => {
        cc.clearRect(0, 0, canvas.width, canvas.height);
        
        let w = 0;
        while (w <= canvas.width) {
            cc.beginPath();
            cc.moveTo(w, 0);
            cc.lineTo(w, canvas.height);
            cc.strokeStyle = "gray";
            cc.lineWidth = 1;
            cc.stroke();
            w += (canvas.height/12);
        }
        
        let h = 0;
        while (h < canvas.height) {
            cc.beginPath();
            cc.moveTo(0, h);
            cc.lineTo(canvas.width, h);
            cc.strokeStyle = "gray";
            cc.lineWidth = 1;
            cc.stroke();
            h += (canvas.height/12);
        }

        cc.beginPath();
        cc.arc(X, Y, 10, 0, (2*Math.PI), false);
        cc.fillStyle = "#FF7043";
        cc.fill();

        if (paused === false) {
            let rnd = Math.random();
            if (rnd >= 0 && rnd < 0.25) {
                if (X <= 0) {
                    X +=  variable/12;
                }
                else{
                    X -=  variable/12;
                }
            }
            else if (rnd >= 0.25 && rnd < 0.5) {
                if (X >= variable) {
                    X -=  variable/12;
                }
                else{
                    X +=  variable/12;
                }
            }
            else if (rnd >= 0.5 && rnd < 0.75) {
                if (Y <= 0) {
                    Y +=  variable/12;
                }
                else{
                    Y -=  variable/12;
                }
            }
            else{
                if (Y >= variable) {
                    Y -=  variable/12;
                }
                else{
                    Y +=  variable/12;
                }
            }
        }

    }, 1000);
});