const button= document.getElementById("button");
const city=document.getElementById("city-input");
const Location=document.getElementById("location");
const time=document.getElementById("time")
const temperature=document.getElementById("temperature")

 async function getdata(location){
    const data= await fetch(`http://api.weatherapi.com/v1/current.json?key=c535ea139d794ef294a154500250207&q=${location}&aqi=yes`)
    return await data.json();
 }

button.addEventListener("click",async()=> {
     const cityinput = city.value;
    const value = await getdata(cityinput);
     console.log(value);
     Location.innerText=`${value.location.name},${value.location.region}-${value.location.country}`;
     time.innerText= value.location.localtime;
     temperature.innerText=value.current.temp_c;
    console.log(value);

    
}
)
