console.log('hello world')
var myAge = 17;
var MyAge = 19;

let mySchool = 'al-bushra';
//let mySchool = 'habby';
let MySchool = 'trust wallet'
console.log(MySchool)

const year = 2034
//const year = 2056
const Year = 2056
console.log(year)
console.log(Year)

let a = 4;
let b = 6;
let c = a * b;
console.log(c)


console.log(5 == '5')

let costPrice = '5000 dollars';
let discount = '0.25%';
let tax = '0.11%';



costPrice = parseFloat(costPrice)
discount = parseFloat(discount)
tax = parseFloat(tax)
console.log(costPrice, discount, tax)
console.log([tax / discount] * costPrice)

//operator precedence

let operation = 2 / 8 + 9 * 4 ** 2;
console.log(operation)
operation = 2 / 8 + 9 * 16;

//addition assignment operator
let finalscore = 18
finalscore = finalscore + 10
finalscore += 10

//subsraction assignment operator

let initialscore = 34
//initialscore = initialscore - 10

console.log(initialscore)

//multiplication assignment operator
initialscore *= 10
console.log(initialscore)

//division asignment operator

initialscore /= 48
console.log(initialscore)
//reminder assignment operator

initialscore %= 3
console.log(initialscore)

//exponentiation assignment operator

initialscore **= 3
console.log(initialscore)

//string assignment 

let text = 'The colors are '
text += 'not very bright'
console.log(text)

///comparison operator

let num1 = 56
let num2 = 78

console.log(num1 < num2)
console.log(num1 > num2)
console.log(num1 <= 90)
console.log(num2 >= 45)
console.log(num1 != 56)
console.log(num1 != '56')
console.log(num1 !== '56')

//string-string comparison & string-number comparison

console.log('a' > 'A')


//logical operator

console.log(true && true)
console.log(true && false)
console.log(false && false)
console.log(false && true)

//OR
console.log(56 < 78 || true)
console.log(56 < 78 || false)
console.log(56 > 78 || true)
console.log(56 > 78 || false)

//NOT

console.log(!true)
console.log(!false)

//logical AND assignment operator; if the operand is true then the second is returned

let aged = 56
aged &&= true
console.log(aged)

let currency = 0

currency &&= 34
console.log(currency)

let profile = {
    name: 'henry nwasu',
    isAdmin: true
}

function fetchcode() {
    return '4xz78p'
}

profile.isAdmin &&= fetchcode()
console.log(profile.isAdmin)

//logical OR assignment operator-- when the first operand evaluate
//then it's returned

let strs = ''
strs ||= 65
console.log(strs)

let participant_score = {
    name: "jabir",
    highscore: 0
}

participant_score.highscore ||= 100
console.log(participant_score.highscore)

//conditional statement

let myFavcolor = 'red'
if (myFavcolor === 'red') {
    console.log('The color is red')
}

let day = new Date();
let hour = day.getHours()
let minutes = day.getMinutes()
console.log(minutes)
console.log(hour)

if (hour > 16) {
    console.log('good evening')
} else {
    console.log('good day')
}

let drivingAge = 18
if (drivingAge >= 18) {
    console.log('you are eligible to drive')
} else {
    console.log('you are still young')
}



let enteredPin = 1234
let accBalance = 550
let correctPin = 1234
let enteredAmount = 300

if (enteredPin === correctPin && enteredAmount <= accBalance) {
    console.log('your transaction is processing...')
} else (
    console.log('check your pin and balance')
)

//nested if

let country = 'Nigeria'
let profession = 'Engineering'

if (country === 'Nigeria') {
    if (profession === 'Engineering') {
        console.log('you are not allowed into the conference room')
    } else {
        console.log('you are welcome')
    }
} else {
    console.log('we want nigerians alone')
}


if (country === 'Nigeria' && profession === 'Engineering') {
    console.log('you are welcome')
} else {
    console.log('we want nigeria engineers only')
}

let cartTotal = 500
let isPremiumMember = false
if (cartTotal >= 500 || isPremiumMember === false) {
    console.log('you are getting free shipping')
} else {
    console.log('shipping price is $5')
}


//a theatre offers student discounts but only on weekdays.they also offer discount to senior citzens at any time
//write a javascript code to output 1.you qualified for a discounted ticket or regular ticket pricing applies 
//assignment
// theatre ticket discount

// let student = true
// let senior = false
// let weekdays = true


//senior citizen get discount anytime
//student get discount only on weekdays 

// if (senior || (student && weekdays)){
//     console.log('you are qualified for a discounted ticket')
// }else{
//     console.log('regular ticket pricing applies')
// }

//operator precedence determines which operator is evaluated first in an expression when there are multiple operators .
// just like in mathematics ;
// multiplication has higher precedence than addition
//always use parentheses  when mixing && and || to avoid confusion

//good 
// if (senior || (student && weekdays))

// //also good (sometimes easier to read)

// if (senior) {
//     console.log("discounted")
// }else if (student && weekdays) {
//     console.log("discounted")
// }else {
//     console.log("regular price")
// }



let student = true
let senior = false
let weekdays = true


//senior citizen get discount anytime
//student get discount only on weekdays 

if (student || (senior && weekdays)) {
    console.log('you are qualified for a discounted ticket')
} else {
    console.log('regular ticket pricing applies')
}



let isStudent = true
let isWeekdays = false
let isSenior = false

if (isSenior || (isStudent && isWeekdays)) {
    console.log('you are qualified for a discounted ticket')
}else{
    console.log('regular ticket pricing applies')
}

//if...else...

let mathGrade = 90;
if (mathGrade > 90){
    console.log('A+')
}else if(mathGrade > 80){
    console.log('A-')
}else if(mathGrade > 70){
    console.log('B+')
}else if(mathGrade > 60){
    console.log('B-')
}else{
    console.log('retake')
}


//ternery operator

let myFavFood = 'Rice'

myFavFood === 'beans' ? console.log('that is my food') : console.log('that is not it')

let message;
let isloggedIn = true
let myText = isloggedIn === true ? message = 'he has logged in' : message = 'he has not logged in'

console.log(myText)
console.log(message)

//switch

let currentDay = new Date().getDay()
// console.log(currentDay)
let output;

switch(currentDay){
    case 0:
       output = 'sunday'
       break;
    case 1:
        output = 'monday'
        break;
    case 2:
       output = 'tuesday'
       break;
    case 3:
        output = 'wednesday'
        break;
    case 4:
       output = 'thursday'
       break;
    case 5:
        output = 'friday'
        break;
    case 6:
        output = 'saturdat'
        break;
    default:
        output = 'its not a day'
}
console.log(output)


let mark = 90;
let grades;

switch (true){

    case mark >= 90:
      grades = 'A+';
      break
    case mark >= 80:
      grades = 'A-';
      break
    case mark >= 70:
      grades = 'B+';
      break
    case mark >= 60:
      grades = 'B-';
      break
    default:
        grades = 'retake'
}
console.log(grades)
    
//loop 

//  for (index = 0; index <= 20; index++){
//      console.log(index)
//  }

 for (i = 0; i <= 20; i++){
    if (i % 2 === 0) {
        console.log(i)
    }
 }


 for (index = 0; index <= 20 ; index++){
    console.log(index + 'a')
 }

 


//write a for loop that counts backwards from 10-1 and then logs blast off at the end
//2.write a for loop that calculate the sum of all numbers between 0-20
//3.write a for loop that itrates from number 1 to 50
//..for multiples of three log fizz instead of the number
//...for numbers which are multiples of both 3 and 5, log fizzbuzz


for (index = 10; index >=1; index--){
    console.log(index)
}  
console.log("blast off ")

let sum = 0;
for (let index = 0; index <=20; index++){
    console.log(sum)
}


for (index = 0; index <=50; index++) {
    console.log(index)
}