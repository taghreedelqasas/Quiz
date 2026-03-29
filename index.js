import {questionsArr,studentGrade,allAnswers} from "./Qusetions.js"

console.log(questionsArr);
console.log(questionsArr[0].id);
let  questionContainer = document.querySelectorAll(".questionContainer") ; 

console.log( questionContainer);
let i= 0 ; 
if(i<5){
display(questionsArr[i])
}

function display(q){
    
    questionContainer[0].innerHTML  = `
    <h1  class="text-center  fw-bold  text-capitalize    " >JavaScriptExam--ITI</h1>
       <div  class=" question  border  border-2  rounded-3  p-4  mt-3  bg-light   " >
       <h1 class="fw-bolder  ">Question ${q.id} of 5</h1>
         
        <p class="text-capitalize text-secondary">${q.text}</p>
         <input   id="input-${i}"   type="text"  placeholder="enter your answer  "   class="d-block my-3  rounded-2  px-3 py-1   w-100  mx-auto border-0 "  >
         </div>
         <div  class="d-flex  gap-2  justify-content-center  align-items-center">
         <button  id="prev-${i}" class="bg-dark  rounded-4  btn  px-4 text-center  text-white   prvBtn  "><span class="mx-2  fw-bolder">←</span>prev</button>
         <button  id="next-${i}"  class="bg-dark  rounded-4  btn   px-4 text-center  text-white  nextBtn   ">Next<span class="mx-2   fw-bolder">→</span></button>
         </div>
       <button  id="finish"  class="bg-dark  rounded-5  btn  fs-4  mx-auto  px-4   py-2  fw-bold   text-center  text-white  finish  ">Finish Exam</button>

    `
      let  prevBtn= document.getElementById(`prev-${i}`)
      let   nextBtn= document.getElementById(`next-${i}`)
      let inputBtn = document.getElementById(`input-${i}`)
      let finishBtn = document.getElementById("finish") ;
        finishBtn.addEventListener("click",()=>{   
                let studentanswer = inputBtn.value ;
                q.check(studentanswer) ;
                     console.log(studentGrade);
                         console.log(allAnswers);
                    // display result   
                         resultDisplay(allAnswers) ;
        })
  
       nextBtn.addEventListener('click',()=>{
            let studentanswer = inputBtn.value ; 
             q.check(studentanswer) ; 
             console.log(studentGrade);
             console.log(allAnswers);           
           if(i <questionsArr.length-1){
            i++; 
           display(questionsArr[i])
     
           }else {
            // display result 
             resultDisplay(allAnswers) ;
           }       
        })

        prevBtn.addEventListener("click",()=>{
             if(i>0){
              i-- ; 
               display(questionsArr[i])
             }
        })



}
// console.log(studentGrade);
 
function resultDisplay(answersArr){
        
        
            let resultHtml = "<ul class='list-unstyled  result-list  py-3  px-2   border-2   '><h2 class=' fw-bold  text-capitalize  mb-4 ' >Results:</h2>"   
            answersArr.forEach((ans)=>{
               
                 if(ans.includes("✔")){
                     resultHtml += `
                <li class="correctAns  text-success  fw-bold ">${ans}<span class="text-black "> pts</span></Li>`
                 }else{
                     resultHtml += `
                <li class="wrongAns  text-danger  fw-bold ">${ans}<span class="text-black "> pts</span></Li>`
                 }
            })
            resultHtml += "</ul>"
            questionContainer[0].innerHTML = `
            <h1  class="text-center  fw-bold  text-capitalize    " >JavaScriptExam--ITI</h1>
            <button id="restart"  class="bg-primary  text-white   w-25  mx-auto   py-1 btn finish    px-2  rounded-3 ">Restart</button>
            ${resultHtml}     
            <h1  class="  fw-bold  text-capitalize  " > Total Grade:<span id="total-Grade"  >${studentGrade}/45</span>  </h1>
            `
            let TotalGra = document.getElementById("total-Grade") ;
            if(studentGrade >=30){
                          TotalGra.classList.add("text-success") ;

            }else if(studentGrade>=25){
               TotalGra.classList.add("text-warning") ;
            }else{
               TotalGra.classList.add("text-danger") ;
            }
            let restartBtn = document.getElementById("restart") ; 



            restartBtn.addEventListener("click",()=>{
                console.log("restart .....");   
                 
              location.reload(); 

                     
           })
      
}




