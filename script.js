 let input=document.querySelector("input");
 let btn=document.querySelector("#searchbtn");
 let btnShow=document.querySelector("#show_more");
 let searchResult=document.querySelector(".search_result");
 let container=document.querySelector(".container");
 

 const accesskey="CszvI-xyPaKDoelSzW4T9lj0RZgriSy6f8Z-iN2eULI";
 let page=1;
 let currentQuery = "";

 btn.addEventListener("click" , ()=>{

  if(input.value.trim()===""){
    alert("Please discribe image");
    return ;
  }
  

  currentQuery = input.value; 
  page=1;
  searchResult.innerHTML = "";

  image();
  
  btnShow.style.display="block";
  input.focus();

 });

  btnShow.addEventListener("click", ()=>{
  if (currentQuery === "") return;
  image();
});
;

async function image() {
  const url = `https://api.unsplash.com/search/photos?page=${page}&query=${currentQuery}&per_page=10&client_id=${accesskey}`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.results) return;

  data.results.forEach((result) => {
    const img = document.createElement("img");
    img.src = result.urls.small;
    img.alt = result.alt_description;
    searchResult.appendChild(img);
  });

  page++;
}


 

   