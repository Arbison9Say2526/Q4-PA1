function showValidity(){
    let voterAge = Number(document.getElementById("age").value);
    if (voterAge >= 18){

    document.getElementById("showValidity").innerHTML = 
    `<h2>Status: You are eligible to vote</h2>`;}

    else{
        
    document.getElementById("showValidity").innerHTML =  
    `<h2>Status: You are too young to vote! Go back to school you baby</h2>`;
    
}
}

function showGrade(){
    let personGrade = Number(document.getElementById("grade").value);
    if (personGrade >= 94 && personGrade <= 100){

    document.getElementById("showGrade").innerHTML = 
    `     <h2>Super A!</h2>`;}

    else if (personGrade >= 87 && personGrade <= 93 ){
        
    document.getElementById("showGrade").innerHTML =  
    `<h2>Great!</h2>`;}
    


else if (personGrade >= 80 && personGrade <=  86 ){
        
    document.getElementById("showGrade").innerHTML =  
    `<h2>Not bad not bad!</h2>`;}

else if (personGrade >= 75 && personGrade <= 79 ){
        
    document.getElementById("showGrade").innerHTML =  
    `<h2>SUPER FFFFFF!!!!111!1111!!</h2>`;}

else{
        
    document.getElementById("showGrade").innerHTML =  
    `<h2>just give up bro</h2>`;}

}