function rolleDice() { 
let result = document.getElementById("result");
let role = Math.floor(Math.random()*6);
let diceFace = ["⚀","⚁","⚂","⚃","⚄","⚅"];
 result.innerHTML=diceFace [role];
}