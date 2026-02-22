const names = [
  "Aarav", "Vihaan", "Ananya", "Ishita",
  "Rohan", "Kabir", "Meera", "Aryan",
  "Sanya", "Dev", "Kriti", "Sam",
  "Rahul", "Priya", "Aditya", "Sneha",
  "Arjun", "Neha", "Vikram", "Pooja",
  "Manish", "Tanya", "Harsh", "Nisha",
  "Riya", "Kunal", "Yash", "Divya",
  "John", "Emma", "Michael", "Sophia",
  "Daniel", "Olivia", "James", "Ava",
  "Chris", "Isabella", "David", "Mia",
  "Ethan", "Lucas", "Noah", "Liam",
  "Zara", "Ayaan", "Reyansh", "Myra"
];

export const generateRandomName = () => {
  return names[Math.floor(Math.random() * names.length)];
};


const messages = [
  "Hello everyone 🔥",
  "Nice stream!",
  "Bro explain again 😅",
  "Love from India 🇮🇳",
  "First comment!",
  "This is amazing",
  "Waiting for this video 😍",
  "Can you share the code?",
  "Super helpful 🙌",
  "Legend watching in 2026 😂",
  "Audio is clear 👍",
  "Mic check 🎤",
  "Who else is watching live?",
  "Big fan from Mumbai ❤️",
  "Please upload part 2!",
  "This deserves more views 💯",
  "You're underrated!",
  "React is powerful 🚀",
  "Can you share GitHub link?",
  "Subscribed just now!",
  "Explain Redux again please",
  "Chat is so fast 😂",
  "Learning a lot today 🙏",
  "Keep going bro 🔥",
  "Watching from office secretly 🤫",
  "Best tutorial on YouTube!",
  "Can you shoutout my name?",
  "Notifications squad 🔔",
  "Replay gang 👀",
  "Typing from phone 📱"
];

export const generateRandomMessage = () => {
  return messages[Math.floor(Math.random() * messages.length)];
};



//Function to check the number is prime
function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

//Function to find the nth prime number
export function findNthPrime(n) {
  let count = 0;
  let num = 2;
  while (count < n) {
    if (isPrime(num)) {
      count++;
    }
    num++;
  }
  return num - 1;
}