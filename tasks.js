// ! Har bir masalaga 10 daqiqadan vaqt sarflang oshib ketmasin...

// Masala - 1✅

// Arraydagi eng katta sonni topish kerak for loop bilan

// const numbers = [23, 45, 67, 89, 34, 56, 33, 151, 78, 20];

// let max = numbers[0] //max bilan kattasini aniqlash

// for(let i = 0; i < numbers.length; i++){
//     if(numbers[i] > max) {
//         max = numbers[i];
//     }
// }
// console.log(max)





// Masala - 2✅

// Arraydagi eng uzun so'zni topib uning oxirgisidan bitta oldingi harfini topish

// const fruites = ["Olma", "Nok", "Anor", "Chegara"];

//  let longest = fruites[0] //uzgaruvchi e'lon qildim 

// // for_of da fruites[] ni ichidagi narsalarni aylanish jarayoni 
// for( let word of fruites ){ 
//     if(word.length > longest.length) {
//         longest = word;
//     }
// }
// let result = longest[longest.length-2] //result array ichidagi eng katta suzni topgandan keyin uni oxirgisidan 1 ta oldingi harfini topish 
// console.log(result)



// Masala - 3✅

// Arraydagi barcha stringning lengthini topish

// const fruites = ["Olma", "anor", "Nok"];

////forOf bilan aylanib chiqish 
// for(let word of fruites){
//      console.log(word.length); //suzlarni uzunligini aniqlash 

// }





// Masala - 4✅

// Arrayda kamida 6 ta toq va juft son bor, va shundan juft sonlarning yarmini ya'ni 18 juft soni bo'lsa uning yarmi 9 sonini bir arrayga solib qaytarib bersin ya'ni hamma juftlarning yarmini bitta arrayga joylash kerak

// const numbers = [23, 58, 96, 31, 74, 44, 152, 531, 26];

// let result = [];

// for(let num of numbers) {
//     if(num % 2 == 0) { //juftlarni aniqlarb olamiz 
//         result.push(num / 2); //push qilib array ni ichiga qushib olamiz
//     }
// }
// console.log(result)


// [29, 48, 37]


// Masala - 5✅

// Arraydagi katta harf bilan boshlangan so'zlarning birinchi harfini kichik qolgan harfini katta qilib, kichik harf bilan boshlanganlarini birinchi harfini katta qolganlarini kichkina qib bersin

// 1_chisi

// const fruites = ["olma", "o'rik", "Nok", "avacado"];

// let result = [];

// for (let word of fruites) {
//     if (word[0] === word[0].toUpperCase()) {
//         word = word[0].toLowerCase() + word.slice(1)
//     } else if (word[0] === word[0].toLowerCase()) {
//         word = word[0].toUpperCase() + word.slice(1);
//     }
//     result.push(word);
// }
// console.log(result);

// 2_chisi

// const fruites = ["olma", "o'rik", "Nok", "avacado"];

// let result = [];

// for (let word of fruites) {
//     if (word[0] === word[0].toUpperCase()) {
//         word = word[0].toLowerCase() + word.slice(1).toUpperCase();
//     } else if (word[0] === word[0].toLowerCase()) {
//         word = word[0].toUpperCase() + word.slice(1).toLowerCase();
//     }
//     result.push(word);
// }
// console.log(result);

// [Olma, nOK]


// Masala - 6

// Promptdan bir so'z kiritish kerak va shu so'zni 3 marta space bilan chiqarib berish kerak for loop da

// example: olma => olma olma olma

// let word = "Apple"

// let result = " ";

// for (let i = 0; i < 3; i++) {
//     result += word + " ";
// }
// console.log(result)




// Masala - 7
// Ichma ich array bor va shu arrayning juft arraylarning birinchi elementining birinchi harflarini birlashtirib qaytarib bersin

// example: const fruitesArray = [["Olma"],["Bexi"],["Anor"],["Xurmo"],["GIlos"],["Kiwi"],["Banan"],];  => BXK

const fruitesArray = [["Olma"],["Bexi"],["Anor"],["Xurmo"],["GIlos"],["Kiwi"],["Banan"],];

let result = " "

for(let i = 1; i < fruitesArray.length; i+= 2 ) {
    result += fruitesArray[i] [0] [0]; 
}
console.log(result);