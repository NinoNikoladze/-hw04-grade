// grade.js - grade for a score from 0 to 100

const score = 0;
let grade;


if(score>=91) {
   grade='A';
} else if (score>=51) {
grade='B';
} else {
    grade='C';
}

const result = score>=51 ? 'passed' : 'not passed';

switch(grade){
    case 'A':
      console.log('Excellent');
       break;
    case 'B':
        console.log('Good');
        break;
    case 'C':
        console.log('Satisfactory');
        break;
    default:
        console.log('Unknown');
}

