let index = Number(sessionStorage.getItem('index'));// retrieve user input
async function loadTour() {
    const response = await fetch('./static/poi.json');// fetch data from Json
    const t = await response.json();
    const tour = t.tours
		return tour
}


window.onload = () => {
	const load = (tour) =>{// creates sequence of content display according to index
		const name = sessionStorage.getItem("name")
		const text = document.getElementById("txt")
		const textContainer = document.getElementById("txtContainer")

		function createText(headNum, txt){
			let heading = document.createElement(headNum); 
			heading.innerText = txt
			textContainer.style.display = "block"
			text.appendChild(heading)
		}

		function removeButton(buttonName){
			let btn = document.getElementById(buttonName)
			btn.remove()
		}
	
		for(let i in tour){
      if(tour[i].Tname == name){
        if(index == 0){
					createText("h3", `Hei! velkommen til ${tour[i].Tname}, løs gåten og finn sporet fra søppelmonsteret.
					
  				                "${tour[i].poi[index].riddle}"` )
          break; 
          
        } else if(index >= tour[i].poi.length){
					removeButton("search")
					removeButton("goBack")
					createText("h4", `Gratulerer, du har funnet alle sporene \u{1F44F}. 
  			 									Du har fullført ${tour[i].Tname} turen, og fanget søppelmonsteret\u{1F600}.
  						 						Viste du at plastflasker tar opptil 450 år å bryte ned!
  						 						Ekte søppel bør også fjernes fra naturen.
  						 						Takk for at du holdt turene våre rene.\u{1F331}` )
          
			  } else {
					removeButton("goBack")
					createText("h3", `Bra jobbet!  Det riktig svaret var ${tour[i].poi[index-1].Pname} 
  				                Løs neste gåten og finn neste ledetråd`)
					h3.classList.add("txt")
					createText("h4", tour[i].poi[index].riddle)
  				
  				const el_search = document.getElementById("search");
    			el_search.classList.add("riddlebtn")
  				el_search.innerText = "Finn!"

          break;
      	}
      }
   	}
	}
	loadTour().then(load)  
}


