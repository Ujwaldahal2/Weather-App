const searchBtn=document.querySelector("#search");
const searchInput=document.querySelector("#input");
const tempDisplay=document.querySelector("#temperature");
const locationDisplay=document.querySelector("#loc");
const timeDisplay=document.querySelector("#time");
const dateDisplay=document.querySelector("#date");
const iconDisplay=document.querySelector("img");
const state=document.querySelector("#condition");


searchBtn.addEventListener("click", async function() {
    const location = searchInput.value;
    if (location != "") {
        // get data
      const data = await  fetchWeather(location);
        // update DOM
        if(data==null){

            return;
        }else{
            updateDOM(data);
        }
        // clear input
        searchInput.value = "";
    }
});


searchInput.addEventListener("click",function(){

})

function updateDOM(data){
    console.log("I am in update DOM");
    const temp=data.current.temp_c;
    tempDisplay.innerHTML=temp+"&#176;C";
    const loc=data.location.name;
    locationDisplay.innerHTML=loc;
    const timeDate=data.location.localtime;
    const [date,time]=timeDate.split(" ");
    const icon=data.current.condition.icon;
    const weatherState=data.current.condition.text;
    timeDisplay.innerHTML=time;
    dateDisplay.innerHTML=date;
    iconDisplay.src=icon;
    state.innerHTML=weatherState;

    
}


 async function fetchWeather(location){
    const url=`http://api.weatherapi.com/v1/current.json?key=aac9ef2b2ffc4101a7931850251910&q=${location}&aqi=no`
    const response= await fetch(url);
    if(response.status==400){
        alert("Location not found");
    }else if(response.status==200){
        const json= await response.json();
        console.log(json);
        return json;
       
    }
  
}
fetchWeather("Tokyo");