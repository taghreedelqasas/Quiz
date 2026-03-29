 export let studentGrade = 0;
 export let allAnswers = [] ; 
 
export  class Question{
    constructor(id,text,correctAnswer,grade){
        this.id = id ; 
        this.text = text ; 
        this.correctAnswer = correctAnswer ; 
        this.grade = grade ; 

    }
     check(answer){
        let  res = '' ;
        

        if(answer.toLowerCase()== this.correctAnswer.toLowerCase()){
             
               studentGrade +=this.grade ; 
             res = this.text + ":" + "✔" + "Correct" +"(you"+answer +")"+this.grade ;
               allAnswers.push(res) ;
            //    console.log(allAnswers); 
        }else{
              res = this.text + ":" + "❌" + "wrong" +"(you"+answer +")"+this.grade ;
               allAnswers.push(res) ;
            //    console.log(allAnswers); 

        }
     }
}

const q1 = new Question(1,"java is Fun(true/false)","true",10) ; 
const q2 = new Question(2,"2+2 = ?","4",10) ; 
const q3 = new Question(3,"what is ES6 ?","it is a programming language",10) ; 
const q4 = new Question(4,"Classes are sugar(true/false)","true",5) ; 
const q5 = new Question(5,"modules use what keywords?(import/export)","import",15) ; 

// q1.check("true") ; 
// console.log(studentGrade);

 export  const questionsArr = [] ; 

function QuestionArr(...arr){
      arr.forEach((q)=>{
             questionsArr.push(q) ; 
      })
}
QuestionArr(q1,q2,q3,q4,q5) ;
console.log( questionsArr); 
