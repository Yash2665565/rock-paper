// let userchoice=0;
// let computerchoice=0;
// let userscorepara=document.getElementById('myscore');
// let computerscorepara=document.getElementById('compscore');
// const choices=document.querySelectorAll('.choice');
// const comuterchoice=()=>{
//   const options=['rock','paper','scissor'];
//   const randomNumber=Math.floor(Math.random()*3);
//   return options[randomNumber];
// }
// const playgame=(userid)=>{
//       const compid=comuterchoice();
//       console.log('User choice:', userid);
//       console.log('Computer choice:', compid);
//       if(userid===compid){
//         alert('Its a tie');
        
//       }
//       let result=false;
       
      
//       let a=0;
//         if(userid==='paper' && compid==='rock'){
//             result=true;
//         }
//         else if(userid==='scissor' && compid==='rock'){
//             result=true;
//         }
//         else if(userid==='rock' && compid==='scissor'){
//             result=true;
//         } 
    
//   let msgg=document.getElementById('msg');
//         if(result===true){
//             console.log('You win');
//             userchoice++;
//             userscorepara.innerText=userchoice;
//             msgg.innerText='You win';
//              msgg.style.color='orange';
//             // document.getElementById('userscore').innertext=a+1;
//         }
//         else{
//             console.log('You lose');
//             computerchoice++;
//             computerscorepara.innerText=computerchoice;
//             msgg.innerText='You lose';
//             msgg.style.color='red';
//             msgg.style.backgroundColor='yellow';
//             // document.getElementById('comscore').innertext=a+1;
//         }
// }
// // const showwinner=()=>{
    
// //     }
// choices.forEach(choice => {  
//    choice.addEventListener('click', () => {
//     const userid=choice.getAttribute('id');
//     playgame(userid);
       
//    });
// }   );
let userchoice=0;
let computerchoices=0;
const choices = document.querySelectorAll('.choice');


 
  choices.forEach(choice => {
     choice.addEventListener('click', (event) => {
let userchoice=choice.getAttribute('id');
playgame(userchoice);
    });
  });
 
  const computerchoice = () => {
    let options=['rock', 'paper', 'scissor'];
    let rsn=Math.floor(Math.random()*3);
    return options[rsn];
  }
  const playgame = (userid) => {
    let compid = computerchoice();
     
    
    if (userid === compid) {
        alert('It\'s a tie');
        return;
    }
    
    let result = false;
    
    if (userid === 'paper' && compid === 'rock') {
        result = true;
    } else if (userid === 'scissor' && compid === 'rock') {
        result = true;
    } else if (userid === 'rock' && compid === 'scissor') {
        result = true;
    }
    
    let msgg = document.getElementById('msg');
    
    if (result) {
        
        userchoice++;
        document.getElementById('myscore').innerText = userchoice;
        msgg.innerText = 'You win by mistake';
        msgg.style.color = 'orange';
    } else {
        
        computerchoices++;
        document.getElementById('compscore').innerText = computerchoices;
        msgg.innerText = 'You lose';
        msgg.style.color = 'red';
        msgg.style.backgroundColor = 'yellow';
    }
  }
 
