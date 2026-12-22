 //Count vowels in String
// let string  ="Hello World";
// let count =0;
// for (let i = 0; i < string.length; i++) {
//     if("aeiou".includes(string[i].toLowerCase())){
//         count++;
//     }
    
// }
//    console.log(count);

// Check Pakindrome
// let stringPalidrome ="Madam";
// let revString ="";
// for (let index = stringPalidrome.length-1; index >=0; index--) {
//     revString += stringPalidrome[index];
// }
// if (stringPalidrome.toLowerCase() == revString.toLowerCase()) {
//     console.log(`The Given word ${stringPalidrome} is palindrome`);
    
// } else {
//         console.log(`The Given word ${stringPalidrome} isn't palindrome`);

// }

//extract first word from sentense
// let string = "Believe you can, and you're halfway there";
// let firstWord = string.split(" ")[0];
// console.log(firstWord);

//Replace all spaces in string with hypens(-)
// let sentence = "Happiness is not something ready-made. It comes from your own actions."
// let replace = sentence.replaceAll(" " , "-");
// console.log(replace);


//spilt a string into an array of words 
// let sentence ="The smallest act of kindness is worth more than the grandest intention."; 
// let words = sentence.split(" ")
// console.log(words);

//convert the first letter of each in a string to uppercase
//  let sentence ="javascript is fun";

//  let words = sentence.split(" ");

//  console.log(words);
 
//  for (let index = 0; index < words.length; index++) {
//  words[index] = words[index][0].toUpperCase()+words[index].slice(1);   
    
//  }

//  console.log(words.join(" "));
 

//Reverse the String 
// let string ="java is fun";
// let revString = "";
// for (let i = string.length-1; i >=0; i--) {
//    revString =revString+string[i]; 
// }
// console.log(revString);

// let string ="banana";
// let target ="a";
// let count =0;

// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }

//Count occurrences of a specific character in a string
// let string ="banana"
// let tragetWord ="a"
// let count =0;

// for (let i = 0; i < string.length; i++) {
//     if (string[i] == tragetWord) {
//         count++;
//     }
// }
// console.log(count);

// Q.9 Remove all non alphanumerical characters
// let str = "Hello, World! 123.";

// let result = str.replace(/[^a-zA-Z0-9]/g, "");

// console.log(result);

//Q.10 check string start and end with same character

let string ="radar"

if(string.length === 0){
    console.log(false);
}else if(string[0] === string[string.length-1]){
    console.log(true);
}else{
    console.log(false);
    
}