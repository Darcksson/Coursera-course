/*Name this external file gallery.js*/

function loadImages(){

    console.log("Images loaded")

    let images = document.querySelectorAll(".preview")

    for(let i = 0; i < images.length; i++){
        images[i].setAttribute("tabindex","0");
    }
}

function upDate(previewPic){
 /* In this function you should 
    1) change the url for the background image of the div with the id = "image" 
    to the source file of the preview image
    
    2) Change the text  of the div with the id = "image" 
    to the alt text of the preview image 
    */

    
    let div_img = document.getElementById("image");
    
    div_img.innerText = previewPic.alt;
    div_img.style.lineHeight = "1200px";
    div_img.style.backgroundImage = "url(" + previewPic.src + ")";
    
    console.log("Alt: " + previewPic.alt);
    console.log("Src: " + previewPic.src);

}

function unDo(){
    /* In this function you should 
    1) Update the url for the background image of the div with the id = "image" 
    back to the orginal-image.  You can use the css code to see what that original URL was
    
    2) Change the text  of the div with the id = "image" 
    back to the original text.  You can use the html code to see what that original text was
    */

    let div_img = document.getElementById("image");
    
    div_img.style.backgroundImage = "url('')";
    div_img.style.lineHeight = "650px"
    div_img.innerText = "Hover over an image below to display here.";

    console.log("Mouse out");
   
	}