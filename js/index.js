function format_input(str) {//capitalize input and trim spaces
    str = str.toLowerCase().split(' ');
    for (var i = 0; i < str.length; i++) {
      str[i] = str[i].charAt(0).toUpperCase() + str[i].slice(1); 
    }
    const title = str.join(' ');
    return title.trim()
  }// https://www.w3resource.com/javascript-exercises/javascript-function-exercise-5.php
  
async function loadTur() {
		const response = await fetch('./static/poi.json');
		const t = await response.json();
		const tour = t.tours
		return tour
}
  
const check = (tour) => {//check if input exist in the Json. Saves it in session storage if its valid
	let userInput = document.getElementById("turName").value;
	let tittle_input = format_input(userInput);
	let valid_t = false
	if(userInput){
		for(let i = 0; i < tour.length; i++){
			if(tour[i].Tname == tittle_input){
				sessionStorage.setItem("name", tittle_input)
				location.href = "/riddle.html"
				valid_t = true
				break
				}
			}
		if(valid_t == false){
			alert("Ugyldig turnavn, vennligst prøv på nytt")
		}
	} else {
		alert("Skriv tur navn")
	}  
}

const turName = () =>{
		loadTur().then(check)
}
		

		