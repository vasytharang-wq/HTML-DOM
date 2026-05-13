// script.js

function showText() {


    var heading = document.getElementById("heading");


    var text = heading.childNodes[0].nodeValue;

    document.getElementById("demo1").innerHTML = text;

  
    document.getElementById("demo2").innerHTML = text;

}