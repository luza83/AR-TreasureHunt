//costumized A-frame component to handle click event from assets 'collect' is used as attribute of a-scene
AFRAME.registerComponent('collect', { 
	init: function(){
		this.collect = function(){
			location.replace("./riddle.html")
			if (sessionStorage.index) {
			  sessionStorage.index = Number(sessionStorage.index) + 1;
			} 
			else {
			  sessionStorage.index = 1;
			}	
	}
		this.el.addEventListener('click', this.collect);
	},
	remove: function(){
		this.el.removeEventListener('click', this.collect);
	}
}); //  https://www.youtube.com/watch?v=PiTPTAAiAvQ&list=PLk1DFay3on2SnvxLAMAmG6LqNHEWiR_mf&index=4&ab_channel=UWRealityLab

const Distance = ([lat1, lon1], [lat2, lon2]) => {//function to calculate  distance between target and user 
    const earthRadius = 6371; 
    const dLat = (lat2-lat1) * Math.PI / 180;  
    const dLon = (lon2-lon1) * Math.PI / 180;  
    const a = Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2)+ Math.sin(dLat/2) * Math.sin(dLat/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = earthRadius * c; 

    return distance;
}// https://www.movable-type.co.uk/scripts/latlong.html

function help() {
  alert("- Rødt lys betyr at du er på feil plass.\n- Gult lys betyr at du nærmer deg til riktig stedet.\n- Grønt lys betyr at du er på riktig stedet.\n- Ved grønt lys, beveg mobilen din rundt for å finne sporet, og ta på det når du ser det")
}

window.onload = () => {
	
	const radius = 0.02; // setting a max radius in km from user to target
	let index = Number(sessionStorage.getItem('index'));
	const name = sessionStorage.getItem("name");
	let downloaded = false;

	if(!index){
		help()
	}

	function Entity(model, position, scale, latitude, longitude) {// function to create entity
	  const entity = document.createElement("a-entity");
	  entity.setAttribute("gltf-model", model);
	  entity.setAttribute('position', position);
	  entity.setAttribute('scale', scale);
	  entity.setAttribute('gps-new-entity-place', {
	    latitude: latitude,
	    longitude: longitude
	  });
	  entity.setAttribute('collect', '');
	  return entity;
	}

	function AssetItem(id, src) { // function to create asset
	  const item = document.createElement("a-asset-item");
	  item.setAttribute("id", id);
	  item.setAttribute("src", src);
	  return item;
	}
	
	function appendEntityAndItem(entity, item) { 
	  document.querySelector("a-scene").appendChild(entity);
	  document.querySelector("a-assets").appendChild(item);
	}

	
const el = document.querySelector("[gps-new-camera]");
el.addEventListener("gps-camera-update-position", async (e) => {//fires an event when device is in a new geographical position
  if (downloaded) {//fetch data from json file
    const response = await fetch('./static/poi.json');
    const t = await response.json();
    const tour = t.tours;

    for (const tourItem of tour) {//loop through json and check which tour was selected ** https://www.programiz.com/javascript/for-of
			
      if (tourItem.Tname === name) {
        const pois = tourItem.poi[index];
        const distance = Distance([pois.coordinates.lat, pois.coordinates.lon], [e.detail.position.latitude, e.detail.position.longitude]);// calculates distance user-target
        const rdlTxt = document.querySelector('.riddleTxt');
        rdlTxt.innerText = pois.riddle;// displays actual riddle on camera scene

        if (distance < radius) {//checks if user is near the target before displaying AR content
          document.querySelector("button").style.backgroundColor = "green";// green button indicates user is near target 

          if (index === tourItem.poi.length - 1) {
            const entity = Entity("#monster", { x: 0, y: -10, z: -20 }, { x: 0.1, y: 0.1, z: 0.1 }, pois.coordinates.lat, pois.coordinates.lon);
            const item = AssetItem("monster", "./static/assets/trash_monster_for_eyeyah/scene.gltf");
            appendEntityAndItem(entity, item);
          } else {
            const entity = Entity("#bottle", { x: 0, y: -20, z: 8 }, { x: 0.6, y: 0.6, z: 0.6 }, pois.coordinates.lat, pois.coordinates.lon);
            const item = AssetItem("bottle", "./static/assets/bottle.glb");
            appendEntityAndItem(entity, item);
          }
        }

        if (distance > radius && distance < 0.1) {//if user is getting close to the maximum radius button turns yellow
          document.querySelector("button").style.backgroundColor = "#FFFF00";
        }
      }
    }
  }
  downloaded = true;
});
};