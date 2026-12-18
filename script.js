
let numberToGuess = Math.round(Math.random()*100);
let attempts = 0 ;


function guessTheNumber(){
    alert("ready  to know the result?");

    attempts= attempts+1;
    displayAttempts.innerHTML = 'Attempts: '+ attempts;
    
    
    if(numberToGuess== enteredNumber.value){
        headline.innerHTML='congratulation you have guessed it right, you won😎🥳🎉';
        const jsConfetti = new JSConfetti();

        jsConfetti.addConfetti();
    
    }

    if(numberToGuess > enteredNumber.value){
        headline.innerHTML='the number is greater than your guess, try again 😁';
    }

    if(numberToGuess < enteredNumber.value){
        headline.innerHTML='the number is lower than your guess, try again😁';
    }
    enteredNumber.value='';
}