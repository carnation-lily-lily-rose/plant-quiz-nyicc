const quizData = [
    {
      question: "OH NO!! you’ve turned into a plant! what is the first thing you do?",
      answers: [
        { value: "Flex your little leaves and check out yourself in a puddle. wow, you look beautiful!!", type: "butterfly pea" },
        { value: "Immediately start gasping and photosynthesizing. There’s work to be done and sunlight to catch!!!", type: "basil" },
        { value: "Vibrate quietly in the corner, observing the other plants and wondering what this all means. How are you going to submit your homework then?", type: "mugwort" },
        { value: "Honestly? I’m tired. This is probably a bad dream. Go back to sleep.", type: "weed" }
      ]
    },
    {
      question: "SUDDENLY, a storm blows in and whips all the plants around. What do you do??",
      answers: [
        { value: "Use the raindrops to wash your leaves so you look fresh for the after-storm glow. Anyways, your skin is so clear with the strong cuticle layer!", type: "butterfly pea" },
        { value: "Shelter the smaller sprouts nearby. We’re all in this together.", type: "basil" },
        { value: "Enjoy the moody atmosphere and stare into the raindrops sadly. It’s the perfect time for some life choice questioning.", type: "mugwort" },
        { value: "Shrug it off. You’ve survived worse than rain. Plus, you’re looking forward to the rainbow after.", type: "weed" }
      ]
    },
    {
      question: "After the rain, a mysterious book appears at your feet (or should I say, roots). What do you wish was inside?",
      answers: [
        { value: "Trendy fashion sketches or a top 10 list of the coolest local gardens.", type: "butterfly pea" },
        { value: "A perfectly organized to-do list for the week so you know exactly what to do.", type: "basil" },
        { value: "Deep, poetic thoughts about the universe and some mysterious charcoal drawings of plants in mist.", type: "mugwort" },
        { value: "A collection of funny jokes and stories about surviving the wild.", type: "weed" }
      ]
    },
    {
      question: "A genie appears from the book and grants you one wish for an accessory. What would you choose?",
      answers: [
        { value: "A set of aesthetically pleasing, color-coordinated gardening tags.", type: "butterfly pea" },
        { value: "A tiny welcome sign for any bees or butterflies passing through.", type: "basil" },
        { value: "A heavy mist of morning fog to keep things private and mysterious.", type: "mugwort" },
        { value: "Nothing. You’re low maintenance and proud of it.", type: "weed" }
      ]
    },
    {
      question: "A nearby plant is wilting, what do you do?",
      answers: [
        { value: " Give them a makeover by leaning over to provide the perfect amount of chic, filtered shade.", type: "butterfly pea" },
        { value: "Encourage them constantly! You’re the ultimate hype-plant.", type: "basil" },
        { value: "Give them space but keep a watchful, protective eye on them from a distance.", type: "mugwort" },
        { value: "Share your nutrients quietly. You aren't looking for credit; you just want them to pull through.", type: "weed" }
      ]
    },
    {
      question: "The sun is setting on your first day as a plant. How do you feel?",
      answers: [
        { value: "Like the trendiest organism in the forest!", type: "butterfly pea" },
        { value: "Productive! You gave 110% to your growth today.", type: "basil" },
        { value: "Introspective. You’ve learned so much about the soul of the soil.", type: "mugwort" },
        { value: "Content. You’re tough, you’re here, and you’re well-loved.", type: "weed" }
      ]
    },
];


const resultData = {
  "butterfly pea": "You have effortlessly cool style and always look put together, even when you’re literally covered in dirt. You love trying new things and probably have the prettiest stationery (or petals) in the room.",
  "basil": "You are the heart of the group project. Approachable, warm, and incredibly hardworking, you never slack off. People feel energized just being around your positive can-do attitude.",
  "mugwort": "You are quiet, mysterious, and deeply thoughtful. You prefer a good book and a notebook full of sketches over a loud party. You have a cool, calm energy that makes people want to know more about you.",
  "weed": "You are funny, sweet, and impossible to keep down. You might be underestimated because you’re lowkey, but you are a secret leader who is fiercely loyal and loved by those who truly know you."
}

let questionNumber = 1;
let type1Count = 0;
let type2Count = 0;
let type3Count = 0;
let type4Count = 0;

let question = document.getElementById('question');
let option1 = document.getElementById('option1');
let option2 = document.getElementById('option2');
let option3 = document.getElementById('option3');
let option4 = document.getElementById('option4');
let text = document.getElementById('text');
let more_text = document.getElementById('more_text')

if (window.location.pathname.includes("results.html")) {
    questionNumber = 10000000000;
}


function displayResults() {
    let plantTypes = JSON.parse(sessionStorage.getItem("plantType"));
    
    let chosenType;

    if(plantTypes.length == 1) {
        chosenType = plantTypes[0]
    } else {
        chosenType = plantTypes[(Math.floor(Math.random() * plantTypes.length))]
    }

    text.innerHTML = `${chosenType.toUpperCase()}`
    more_text.innerHTML = resultData[chosenType]
    
}

function update(){

    if(questionNumber <= 6){
        let q = quizData[questionNumber - 1];

            question.innerHTML= q.question;
            option1.innerHTML = q.answers[0].value;
            option2.innerHTML = q.answers[1].value;
            option3.innerHTML = q.answers[2].value;
            option4.innerHTML = q.answers[3].value;
            
    } else {
        window.location.replace("results.html")
    }

    console.log(questionNumber);
    
}

function logAnswer(answerIndex){
    
    if(Number(answerIndex) == 1) {
        type1Count += 1
    } else if(Number(answerIndex) == 2) {
        type2Count += 1
    } else if(Number(answerIndex) == 3) {
        type3Count += 1
    } else if(Number(answerIndex) == 4) {
        type4Count += 1
    }

    console.log(answerIndex);

    console.log([type1Count, type2Count, type3Count, type4Count]);

    if(questionNumber == 6) {
        let scores = {
            "butterfly pea": type1Count,
            "basil": type2Count,
            "mugwort": type3Count,
            "weed": type4Count
        };
        
        let highestScore = Math.max(...Object.values(scores))
        
        let topTypes = Object.keys(scores).filter(type => scores[type] === highestScore);
        console.log(topTypes)

        sessionStorage.setItem("plantType", JSON.stringify(topTypes));
    }

    questionNumber += 1;
    update();
}

window.onload = () => {
    if(questionNumber <= 6) {
        update();
    }
}

if (window.location.pathname.includes("results.html")) {
    displayResults();
}