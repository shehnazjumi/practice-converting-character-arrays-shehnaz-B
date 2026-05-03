// Task 1: Decode the Following Reversed Messages

// 1. Define the reversed messages
let message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let message3 = "!elpoep rehto morf tnereﬃd on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

// Function to decode a message using split, reverse, and join
function decodeMessage(message) {
  return message.split('').reverse().join('');
}

console.log("--- Task 1: Decoded Messages ---");
console.log("Message 1:", decodeMessage(message1));
console.log("Message 2:", decodeMessage(message2));
console.log("Message 3:", decodeMessage(message3));
console.log("Message 4:", decodeMessage(message4));

// Task 2: Write your own reverse messages

console.log("\n--- Task 2: Custom Inspirational Messages ---");

// 1. Write your own original messages of inspiration
let originalMessage1 = "Keep learning and building new things every day!";
let originalMessage2 = "You are doing great, keep going!";

// 2. Convert and reverse the messages using string and array methods
let reversedMessage1 = originalMessage1.split('').reverse().join('');
let reversedMessage2 = originalMessage2.split('').reverse().join('');

// 3. Log the messages
console.log("Original Message 1:", originalMessage1);
console.log("Reversed Message 1:", reversedMessage1);
console.log("\nOriginal Message 2:", originalMessage2);
console.log("Reversed Message 2:", reversedMessage2);
