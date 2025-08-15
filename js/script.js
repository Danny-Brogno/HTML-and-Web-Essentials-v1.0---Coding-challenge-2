// DROPDOWN MENU
function showAndHide() {
  $(".dropdown").toggleClass("hide");
  $(".dropdown").toggleClass("menu-on");
  $(".drop-links").toggleClass("menu-off");
  $("main").toggleClass("blur");
};

function leaveMenu() {
  $(".dropdown").addClass("hide");
};

function mainFun() {
  
  // MAKES TEXT IN PARAGRAP SMALLER
  $("#smaller").on("click", function() {
    $(".random-text").animate({fontSize: "0.8em", lineHeight: "1em"}, 2000);
  });
  
  // MOVES TEXT ON THE RIGHT
  $("#move").on("click", function() {
    $(".random-text").animate({lineHeight: "1em", width: "50%"}, 2000);
  });
  
  // DELETES ALL ANIMATIONS
  $("#delete-animations").click(function() {
    $(".random-text").animate({fontSize: "1.2em", lineHeight: "60px", width: "90%"}, 2000);
  });
  
}

/* INIT */
function init () {
  $(".fa-bars").click(showAndHide);
  $(".dropdown").mouseleave(leaveMenu);
  mainFun();
};

$(document).ready(init);