const file = document.getElementById("file-input")
const imgContainer = document.getElementById("preview")

 file.addEventListener("change", (event) => {
   const file = event.target.files[0];
   if (!file) return;

   const reader = new FileReader();
   reader.onload = (e) => {
     imgContainer.src = e.target.result; 
   };
   reader.readAsDataURL(file); 
 });
