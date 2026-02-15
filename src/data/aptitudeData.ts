export interface AptitudeQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: "logical" | "quantitative" | "verbal";
}

export const aptitudeQuestions: Record<number, AptitudeQuestion[]> = {
  1: [
    { id: "w1q1", question: "If all roses are flowers and some flowers fade quickly, which statement is true?", options: ["All roses fade quickly", "Some roses may fade quickly", "No roses fade quickly", "All flowers are roses"], correctAnswer: 1, category: "logical" },
    { id: "w1q2", question: "What comes next in the series: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "36"], correctAnswer: 1, category: "quantitative" },
    { id: "w1q3", question: "Choose the word most similar to 'Benevolent':", options: ["Hostile", "Kind", "Indifferent", "Greedy"], correctAnswer: 1, category: "verbal" },
    { id: "w1q4", question: "A train travels 60 km in 40 minutes. What is its speed in km/h?", options: ["80 km/h", "90 km/h", "100 km/h", "60 km/h"], correctAnswer: 1, category: "quantitative" },
    { id: "w1q5", question: "If APPLE is coded as ELPPA, how is MANGO coded?", options: ["OGNAM", "OGANM", "GNAMO", "NAMGO"], correctAnswer: 0, category: "logical" },
    { id: "w1q6", question: "Find the odd one out: Cat, Dog, Whale, Rabbit", options: ["Cat", "Dog", "Whale", "Rabbit"], correctAnswer: 2, category: "logical" },
    { id: "w1q7", question: "The ratio of boys to girls is 3:5. If there are 40 students, how many boys?", options: ["12", "15", "18", "20"], correctAnswer: 1, category: "quantitative" },
    { id: "w1q8", question: "Choose the correct spelling:", options: ["Accomodate", "Accommodate", "Acommodate", "Acomodate"], correctAnswer: 1, category: "verbal" },
    { id: "w1q9", question: "If A is B's sister and C is B's mother, what is A to C?", options: ["Mother", "Daughter", "Sister", "Aunt"], correctAnswer: 1, category: "logical" },
    { id: "w1q10", question: "Select the antonym of 'Ephemeral':", options: ["Temporary", "Permanent", "Brief", "Short-lived"], correctAnswer: 1, category: "verbal" },
  ],
  2: [
    { id: "w2q1", question: "Complete the pattern: 1, 1, 2, 3, 5, 8, ?", options: ["11", "12", "13", "10"], correctAnswer: 2, category: "quantitative" },
    { id: "w2q2", question: "All managers are leaders. Some leaders are visionary. Which is valid?", options: ["All managers are visionary", "Some managers may be visionary", "No managers are visionary", "All visionary are managers"], correctAnswer: 1, category: "logical" },
    { id: "w2q3", question: "Choose the word that best completes: 'The professor's lecture was so ___ that students fell asleep.'", options: ["Riveting", "Monotonous", "Exciting", "Brief"], correctAnswer: 1, category: "verbal" },
    { id: "w2q4", question: "If 5x - 3 = 17, what is x?", options: ["3", "4", "5", "2"], correctAnswer: 1, category: "quantitative" },
    { id: "w2q5", question: "Which figure completes the pattern? Square, Triangle, Pentagon, ?", options: ["Circle", "Hexagon", "Rectangle", "Octagon"], correctAnswer: 1, category: "logical" },
    { id: "w2q6", question: "A product costs $120 after a 20% discount. What was the original price?", options: ["$140", "$144", "$150", "$160"], correctAnswer: 2, category: "quantitative" },
    { id: "w2q7", question: "Choose the correctly punctuated sentence:", options: ["Its a beautiful day.", "It's a beautiful day.", "Its' a beautiful day.", "It is' a beautiful day."], correctAnswer: 1, category: "verbal" },
    { id: "w2q8", question: "If the day before yesterday was Thursday, what day is tomorrow?", options: ["Saturday", "Sunday", "Monday", "Friday"], correctAnswer: 1, category: "logical" },
    { id: "w2q9", question: "What is 15% of 240?", options: ["32", "34", "36", "38"], correctAnswer: 2, category: "quantitative" },
    { id: "w2q10", question: "Which word means 'to make something less severe'?", options: ["Aggravate", "Mitigate", "Complicate", "Escalate"], correctAnswer: 1, category: "verbal" },
  ],
  3: [
    { id: "w3q1", question: "A clock shows 3:15. What is the angle between the hour and minute hand?", options: ["0°", "7.5°", "15°", "22.5°"], correctAnswer: 1, category: "quantitative" },
    { id: "w3q2", question: "Statement: Some dogs are cats. All cats are animals. Conclusion: Some dogs are animals.", options: ["True", "False", "Cannot be determined", "Partially true"], correctAnswer: 0, category: "logical" },
    { id: "w3q3", question: "Choose the synonym of 'Ubiquitous':", options: ["Rare", "Omnipresent", "Hidden", "Unique"], correctAnswer: 1, category: "verbal" },
    { id: "w3q4", question: "If the perimeter of a square is 48 cm, what is its area?", options: ["144 sq cm", "128 sq cm", "112 sq cm", "96 sq cm"], correctAnswer: 0, category: "quantitative" },
    { id: "w3q5", question: "In a row of children, Ravi is 7th from left and 12th from right. How many children total?", options: ["17", "18", "19", "20"], correctAnswer: 1, category: "logical" },
    { id: "w3q6", question: "A man walks 5 km North, then 3 km East. How far is he from the start?", options: ["√34 km", "8 km", "√32 km", "7 km"], correctAnswer: 0, category: "quantitative" },
    { id: "w3q7", question: "Choose the correct form: 'Neither the teacher nor the students ___ present.'", options: ["was", "were", "is", "has been"], correctAnswer: 1, category: "verbal" },
    { id: "w3q8", question: "If 'COMPUTER' = 111, then 'MOUSE' = ?", options: ["72", "73", "75", "77"], correctAnswer: 2, category: "logical" },
    { id: "w3q9", question: "Simple interest on $5000 at 8% for 2 years is:", options: ["$600", "$ 700", "$800", "$900"], correctAnswer: 2, category: "quantitative" },
    { id: "w3q10", question: "What does 'Pragmatic' mean?", options: ["Idealistic", "Practical", "Theoretical", "Emotional"], correctAnswer: 1, category: "verbal" },
  ],
  4: [
    { id: "w4q1", question: "If x² - 5x + 6 = 0, what are the values of x?", options: ["2 and 3", "1 and 6", "-2 and -3", "1 and 5"], correctAnswer: 0, category: "quantitative" },
    { id: "w4q2", question: "All birds can fly. Penguins are birds. Therefore:", options: ["Penguins can fly", "The premise is wrong", "Some birds cannot fly", "Penguins are not birds"], correctAnswer: 1, category: "logical" },
    { id: "w4q3", question: "Choose the word that is spelt correctly:", options: ["Occurence", "Occurrence", "Occurrance", "Ocurrence"], correctAnswer: 1, category: "verbal" },
    { id: "w4q4", question: "A car travels 150 km in 2.5 hours. What is its average speed?", options: ["55 km/h", "60 km/h", "65 km/h", "70 km/h"], correctAnswer: 1, category: "quantitative" },
    { id: "w4q5", question: "Mirror image of 'BIRD' is:", options: ["DRIB", "BRID", "DIRD", "BRID (reversed)"], correctAnswer: 0, category: "logical" },
    { id: "w4q6", question: "Compound interest on $1000 at 10% for 2 years is:", options: ["$200", "$210", "$220", "$205"], correctAnswer: 1, category: "quantitative" },
    { id: "w4q7", question: "Choose the antonym of 'Verbose':", options: ["Wordy", "Concise", "Elaborate", "Lengthy"], correctAnswer: 1, category: "verbal" },
    { id: "w4q8", question: "If P > Q, Q > R, and R > S, which is greatest?", options: ["S", "R", "Q", "P"], correctAnswer: 3, category: "logical" },
    { id: "w4q9", question: "The average of 5 numbers is 20. If one number is removed, avg becomes 18. What was removed?", options: ["24", "26", "28", "30"], correctAnswer: 2, category: "quantitative" },
    { id: "w4q10", question: "What does 'Ambiguous' mean?", options: ["Clear", "Uncertain", "Definite", "Obvious"], correctAnswer: 1, category: "verbal" },
  ],
  5: [
    { id: "w5q1", question: "If log₁₀(x) = 2, what is x?", options: ["20", "100", "200", "10"], correctAnswer: 1, category: "quantitative" },
    { id: "w5q2", question: "Statement: No teachers are students. Some students are athletes. Conclusion: Some athletes are not teachers.", options: ["True", "False", "Uncertain", "Invalid"], correctAnswer: 0, category: "logical" },
    { id: "w5q3", question: "Choose the meaning of 'Ameliorate':", options: ["Worsen", "Improve", "Maintain", "Ignore"], correctAnswer: 1, category: "verbal" },
    { id: "w5q4", question: "A pipe fills a tank in 6 hours, another empties it in 8 hours. How long to fill if both open?", options: ["20 hrs", "24 hrs", "12 hrs", "16 hrs"], correctAnswer: 1, category: "quantitative" },
    { id: "w5q5", question: "Find the missing number: 3, 9, 27, 81, ?", options: ["162", "216", "243", "324"], correctAnswer: 2, category: "logical" },
    { id: "w5q6", question: "Profit % if CP = $400 and SP = $500?", options: ["20%", "25%", "30%", "15%"], correctAnswer: 1, category: "quantitative" },
    { id: "w5q7", question: "'Garrulous' is most similar to:", options: ["Quiet", "Talkative", "Angry", "Sad"], correctAnswer: 1, category: "verbal" },
    { id: "w5q8", question: "How many triangles in a figure with 5 overlapping triangles?", options: ["5", "8", "10", "It depends on arrangement"], correctAnswer: 3, category: "logical" },
    { id: "w5q9", question: "Time for $2000 to become $2200 at 5% simple interest?", options: ["1 year", "2 years", "3 years", "4 years"], correctAnswer: 1, category: "quantitative" },
    { id: "w5q10", question: "Choose the correct idiom: 'To ___ the bullet'", options: ["bite", "chew", "eat", "swallow"], correctAnswer: 0, category: "verbal" },
  ],
  6: [
    { id: "w6q1", question: "Probability of getting a sum of 7 when rolling two dice?", options: ["1/6", "5/36", "6/36", "7/36"], correctAnswer: 0, category: "quantitative" },
    { id: "w6q2", question: "If A can do a job in 10 days and B in 15 days, together they finish in?", options: ["5 days", "6 days", "7 days", "8 days"], correctAnswer: 1, category: "quantitative" },
    { id: "w6q3", question: "Choose the passive voice of: 'She writes a letter.'", options: ["A letter is written by her.", "A letter was written by her.", "A letter has been written.", "A letter is being written."], correctAnswer: 0, category: "verbal" },
    { id: "w6q4", question: "Next in series: AZ, BY, CX, DW, ?", options: ["EV", "EU", "FV", "EX"], correctAnswer: 0, category: "logical" },
    { id: "w6q5", question: "Area of a triangle with base 10 cm and height 8 cm:", options: ["80 sq cm", "40 sq cm", "60 sq cm", "20 sq cm"], correctAnswer: 1, category: "quantitative" },
    { id: "w6q6", question: "What does 'Cogent' mean?", options: ["Weak", "Convincing", "Confused", "Angry"], correctAnswer: 1, category: "verbal" },
    { id: "w6q7", question: "Blood relation: A is father of B. B is sister of C. D is mother of C. How is A related to D?", options: ["Father", "Brother", "Husband", "Son"], correctAnswer: 2, category: "logical" },
    { id: "w6q8", question: "HCF of 36 and 48 is:", options: ["6", "8", "12", "24"], correctAnswer: 2, category: "quantitative" },
    { id: "w6q9", question: "Complete the analogy: Book : Author :: Film : ?", options: ["Actor", "Director", "Producer", "Viewer"], correctAnswer: 1, category: "logical" },
    { id: "w6q10", question: "Choose the word opposite to 'Frugal':", options: ["Thrifty", "Extravagant", "Economical", "Prudent"], correctAnswer: 1, category: "verbal" },
  ],
};
