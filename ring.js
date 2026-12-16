// პირადი მონაცემები

const firstName = "Bakari";
const lastName = "Malania";
const birthDate = "1999";
let activeStatus = true;
let rank = "შეგირდი";
let complitedQuests = 1;
const curentYear = 2026;
let age = curentYear - parseInt(birthDate);

console.log(`სახელი: ${firstName}
    გვარი: ${lastName}
    დაბადების თარიღი: ${birthDate}
    ასაკი: ${age}
    აქტიური სტატუსი: ${activeStatus}
    რანგი: ${rank}
    შესრულებული დავალებების რაოდენობა: ${complitedQuests}`);

console.log(`typeof ${firstName}: ${typeof firstName}
    typeof ${lastName}: ${typeof lastName}
    typeof ${birthDate}: ${typeof birthDate}
    typeof ${age}: ${typeof age}
    typeof ${activeStatus}: ${typeof activeStatus}
    typeof ${rank}: ${typeof rank}
    typeof ${complitedQuests}: ${typeof complitedQuests}`);

// განახლდა რანკი და შესრულებული დავალებების რაოდენობა.

rank = "მებრძოლი";
complitedQuests = 2;

// განახლებული მონაცემები

console.log(`სახელი: ${firstName}
    გვარი: ${lastName}
    დაბადების თარიღი: ${birthDate}
    ასაკი: ${age}
    აქტიური სტატუსი: ${activeStatus}
    რანგი: ${rank}
    შესრულებული დავალებების რაოდენობა: ${complitedQuests}`);

// "ბეჭედის სამი სახე" , არჩევითი დავალება +30 XP

let mentorNote = "ყველაფერს კარგად აკეთებ, ასე გააგრძელე!";

console.log(`მენტორის შენიშვნა: ${mentorNote}
    სახელი: ${firstName}
    გვარი: ${lastName}
    დაბადების თარიღი: ${birthDate} 
    ასაკი: ${age}
    აქტიური სტატუსი: ${activeStatus}
    რანგი: ${rank}
    შესრულებული დავალებების რაოდენობა: ${complitedQuests}`);

console.log(`სახელი: ${firstName}
    გვარი: ${lastName}
    რანგი: ${rank}
    შესრულებული დავალებების რაოდენობა: ${complitedQuests}`);

console.log(
  `მენტორის შენიშვნა: ${mentorNote},სახელი: ${firstName}, გვარი: ${lastName}, რანგი: ${rank}, შესრულებული დავალებების რაოდენობა: ${complitedQuests}`,
);
