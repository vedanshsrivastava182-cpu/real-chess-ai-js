<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Real Chess JS (Pro Upgrade)</title>
<style>
body{
  margin:0;
  display:flex;
  justify-content:center;
  align-items:center;
  height:100vh;
  background:#222;
  font-family:Arial;
}
#board{
  width:480px;
  height:480px;
  display:grid;
  grid-template-columns:repeat(8,1fr);
  grid-template-rows:repeat(8,1fr);
  border:4px solid #fff;
}
.cell{
  display:flex;
  justify-content:center;
  align-items:center;
  font-size:32px;
  cursor:pointer;
}
.white{background:#f0d9b5;}
.black{background:#b58863;}
.selected{outline:3px solid yellow;}
</style>
</head>
<body>
<div id="board"></div>

<script>
const boardEl=document.getElementById("board");

const pieces={
 r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",p:"♟",
 R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔",P:"♙"
};

let board=[
"r","n","b","q","k","b","n","r",
"p","p","p","p","p","p","p","p",
" "," "," "," "," "," "," "," ",
" "," "," "," "," "," "," "," ",
" "," "," "," "," "," "," "," ",
" "," "," "," "," "," "," "," ",
"P","P","P","P","P","P","P","P",
"R","N","B","Q","K","B","N","R"
];

let selected=null;
let turn="white";

function isWhite(p){return p===p.toUpperCase();}
function isBlack(p){return p===p.toLowerCase();}

function draw(){
 boardEl.innerHTML="";
 for(let i=0;i<64;i++){
   let cell=document.createElement("div");
   cell.className="cell";
   let row=Math.floor(i/8),col=i%8;
   cell.classList.add((row+col)%2==0?"white":"black");

   let p=board[i];
   if(p!=" ") cell.innerText=pieces[p];
   if(selected===i) cell.classList.add("selected");

   cell.onclick=()=>click(i);
   boardEl.appendChild(cell);
 }
}

function click(i){
 let p=board[i];

 if(selected===null){
   if(p!=" " && ((turn==="white" && isWhite(p)) || (turn==="black" && isBlack(p)))){
     selected=i;
   }
 }else{
   if(validMove(selected,i)){
     move(selected,i);
   }
   selected=null;
 }
 draw();
}

function move(f,t){
 board[t]=board[f];
 board[f]=" ";
 turn=turn==="white"?"black":"white";
 setTimeout(aiMove,200);
}

function validMove(f,t){
 let p=board[f];
 let r1=Math.floor(f/8),c1=f%8;
 let r2=Math.floor(t/8),c2=t%8;
 let dr=r2-r1,dc=c2-c1;

 if(board[t]!=" " && ((isWhite(p)&&isWhite(board[t]))||(isBlack(p)&&isBlack(board[t])))) return false;

 switch(p.toLowerCase()){
   case "p":
     let dir=isWhite(p)?-1:1;
     if(dc===0 && board[t]==" "){
       if(dr===dir) return true;
     }
     if(Math.abs(dc)===1 && dr===dir && board[t]!=" ") return true;
     return false;

   case "r":
     if(dr!==0 && dc!==0) return false;
     return clearPath(f,t);

   case "b":
     if(Math.abs(dr)!==Math.abs(dc)) return false;
     return clearPath(f,t);

   case "q":
     if(dr===0||dc===0||Math.abs(dr)==Math.abs(dc))
       return clearPath(f,t);
     return false;

   case "n":
     return (Math.abs(dr)==2&&Math.abs(dc)==1)||(Math.abs(dr)==1&&Math.abs(dc)==2);

   case "k":
     return Math.abs(dr)<=1 && Math.abs(dc)<=1;
 }
 return false;
}

function clearPath(f,t){
 let r1=Math.floor(f/8),c1=f%8;
 let r2=Math.floor(t/8),c2=t%8;
 let dr=Math.sign(r2-r1),dc=Math.sign(c2-c1);
 r1+=dr;c1+=dc;
 while(r1!==r2||c1!==c2){
   if(board[r1*8+c1]!=" ") return false;
   r1+=dr;c1+=dc;
 }
 return true;
}

function aiMove(){
 let best=null;
 let bestScore=-9999;

 for(let f=0;f<64;f++){
   let p=board[f];
   if(p==" "||!isBlack(p)) continue;

   for(let t=0;t<64;t++){
     if(validMove(f,t)){
       let score=evaluateMove(f,t);
       if(score>bestScore){
         bestScore=score;
         best=[f,t];
       }
     }
   }
 }

 if(best) move(best[0],best[1]);
}

function evaluateMove(f,t){
 let val={p:1,n:3,b:3,r:5,q:9,k:100};
 let target=board[t];
 let score=0;
 if(target!=" ") score=val[target.toLowerCase()]||0;
 return score+Math.random();
}

draw();
</script>
</body>
</html>
