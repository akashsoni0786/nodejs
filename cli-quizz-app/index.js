import readline from 'readline';
import fs from 'fs';

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

const showQuestions = () => {
    const questions = JSON.parse(fs.readFileSync('./questions.json', 'utf-8'));
    console.log('Welcome to the Quiz App!');
    console.log('Please answer the following questions:');
    let currentQuestion = 0;
    let score = 0;
    const askQuestion = () => {
        if (currentQuestion < questions.length) {
            const question = questions[currentQuestion];
            console.log(`${currentQuestion + 1}. ${question.question}`);
            console.log(`A. ${question.A}`);
            console.log(`B. ${question.B}`);
            console.log(`C. ${question.C}`);
            console.log(`D. ${question.D}`);
        }
    };
    askQuestion();
    rl.on('line',(answer)=>{
        const question = questions[currentQuestion];
        if(answer.toUpperCase() === question.answer.toUpperCase()){
            score++;
        } else {
            // console.log('Incorrect.');
        }
        currentQuestion++;
        console.log('-----------------------------');
        if(questions.length === currentQuestion){
            console.log('Quiz completed!');
            console.log(`Your score is: ${score}/${questions.length}`);
            rl.close();
            return;
        } else {
            askQuestion();
        }
    });
}

showQuestions();