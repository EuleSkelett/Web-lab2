import { calculateAverage } from './calculateAverage.js';
import { findTopStudent } from './findTopStudent.js';
import { filterFailed } from './filterFailed.js';
import { addLetterGrade } from './addLetterGrade.js';

const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

const passScore = 60;


console.log( 'Средний балл группы: ', calculateAverage(grades), '\n' )
console.log( 'Лучший студент: ', findTopStudent(grades), '\n' )
console.log( 'Список должников: ', filterFailed(grades, passScore), '\n' )
console.log( 'Итоговый массив с буквенными оценками: \n', addLetterGrade(grades) )