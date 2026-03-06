
        const pen= document.querySelector("#pen");
        pen.addEventListener("click",()=>{
            settool("pen");
        })
        const eraser= document.querySelector("#eraser");
        eraser.addEventListener("click",()=>{
            settool("eraser");
        })  
        
        let canvas = document.querySelector("#canvas");
        const btn = document.querySelector("#btn");
        const ctx = canvas.getContext("2d");
        let drawing = false;
        let tool = "pen";
        function settool(selectedtool){
            tool = selectedtool;
        }
        canvas.addEventListener("mousedown",() =>{
            drawing = true;
            ctx.beginPath();
            
        })
        canvas.addEventListener("mouseup",() =>{
            drawing = false;
            ctx.beginPath();
            
        })
        canvas.addEventListener("mousemove",draw);
        
        function draw(e){
            if(!drawing) return;
            // keep cursor visible during drawing
            canvas.style.cursor = 'crosshair';
            ctx.lineWidth = (tool === "pen") ? 2:20;
            ctx.strokeStyle = (tool === "pen")? "black" : "white";
            ctx.lineCap = "round";
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(e.offsetX, e.offsetY);


        }
        btn.addEventListener("click",()=>{
            const InputText = document.querySelector("#inputText").value;
            ctx.font = "20px arial";
            ctx.fillStyle ="blue";
            ctx.fillText(InputText,50,50);
        })

    