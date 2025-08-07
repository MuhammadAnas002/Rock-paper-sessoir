let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscore = document.querySelector("#userscore");
const compscore = document.querySelector("#compscore");

//genrating comp choice
const  gencompchoice =()=>{
    const options = ["rock","paper","scissors"];
    const randidx = Math.floor(Math.random() * 3) ;
    return options [randidx];
}

const drawgame = ()=>{
    console.log("game was draw");
    msg.innerText = ("game was draw. play again");
    msg.style.background = "rgb(3, 3, 15)";
}

const showwinner =(userwin ,userchoice , compchoice)=> {
    if(userwin){
        console.log("you are win");
        userScore++;
        userscore.innerText = userScore;
        msg.innerText = `you are win your ${userchoice} beats ${compchoice}`;
        msg.style.background = "green";
    }else {
        console.log("you are loss");
        compScore++;
        compscore.innerText = compScore;
        msg.innerText = `you are loss ${compchoice} beats your ${userchoice}`;
        msg.style.background = "red";
    }
}

const playgame = (userchoice)=>{
    console.log("user choice =", userchoice);
    const compchoice = gencompchoice();
    console.log("comp choice =",compchoice);


    if(userchoice===compchoice){
        //game draw
        drawgame();
    }else{
        let userwin = true;
        if(  userchoice==="rock"){
            //scissor ,paper
            userwin = compchoice==="paper" ? false : true;
            drawgame();
        }else if(userchoice==="paper") {
            //rock , scissor
            userwin = compchoice==="scissors" ? false : true;
        }else {
            //rock , paper
          userwin =  compchoice==="rock" ? false : true;
        }
        showwinner(userwin , userchoice, compchoice);
    }
}

choices.forEach((choice)=>{
    //console.log(choice);
    choice.addEventListener("click",()=>{
    const userchoice =choice.getAttribute("id");
    playgame(userchoice);

    });
});