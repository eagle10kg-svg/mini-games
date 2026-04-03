function showGame(id) {
    document.querySelectorAll(".game").forEach(g => g.style.display = "none");
    document.getElementById(id).style.display = "block";
}

/* 🔢 GUESS */
let randomNum = Math.floor(Math.random()*10)+1;
function checkGuess() {
    let val = document.getElementById("guessInput").value;
    document.getElementById("guessResult").innerText =
        val == randomNum ? "Туура!" : "Ката!";
}

/* ✊ RPS */
function play(user) {
    let arr = ["rock","paper","scissors"];
    let comp = arr[Math.floor(Math.random()*3)];

    let result = "";
    if (user === comp) result="Тең!";
    else if (
        (user=="rock"&&comp=="scissors")||
        (user=="paper"&&comp=="rock")||
        (user=="scissors"&&comp=="paper")
    ) result="Жеңдиң!";
    else result="Жеңилдиң!";

    document.getElementById("rpsResult").innerText =
        "Комп: "+comp+" | "+result;
}

/* ⚡ CLICK GAME */
let clicks = 0;
function startClickGame() {
    clicks = 0;
    document.getElementById("clickScore").innerText = clicks;

    let btn = document.getElementById("clickScore");
    btn.onclick = () => {
        clicks++;
        btn.innerText = clicks;
    };

    setTimeout(()=>{
        alert("Упай: "+clicks);
        btn.onclick = null;
    },10000);
}

/* 🐍 SNAKE */
let canvas = document.getElementById("snakeCanvas");
let ctx = canvas.getContext("2d");

let snake = [{x:10,y:10}];
let food = {x:5,y:5};
let dx=1, dy=0;

document.addEventListener("keydown", e=>{
    if(e.key=="ArrowUp"){dx=0;dy=-1}
    if(e.key=="ArrowDown"){dx=0;dy=1}
    if(e.key=="ArrowLeft"){dx=-1;dy=0}
    if(e.key=="ArrowRight"){dx=1;dy=0}
});

function draw() {
    ctx.fillStyle="black";
    ctx.fillRect(0,0,300,300);

    snake.forEach(s=>{
        ctx.fillStyle="lime";
        ctx.fillRect(s.x*15,s.y*15,15,15);
    });

    ctx.fillStyle="red";
    ctx.fillRect(food.x*15,food.y*15,15,15);

    let head={x:snake[0].x+dx,y:snake[0].y+dy};
    snake.unshift(head);

    if(head.x==food.x && head.y==food.y){
        food={
            x:Math.floor(Math.random()*20),
            y:Math.floor(Math.random()*20)
        };
    } else {
        snake.pop();
    }
}

setInterval(draw,200);

