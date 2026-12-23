
// JavaScript function for the Home page
function showMessage() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting my personal website!";

    $("#message").css({
        "color": "#c084fc",
        "margin-top": "15px",
        "font-weight": "bold"
    }).hide().fadeIn(600);
}

// jQuery document ready function
$(document).ready(function () {

    // Navigation hover effect
    $("nav a").hover(
        function () {
            $(this).css("color", "#c084fc");
        },
        function () {
            $(this).css("color", "");
        }
    );

    // Welcome alert when clicking the home heading
    $(".home h2").click(function () {
        alert("Welcome to my Resume and Bio-data Website!");
    });

    // Smooth scrolling
    $('a[href^="#"]').click(function (event) {
        const target = $(this).attr("href");

        if (target.length > 1 && $(target).length) {
            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top
            }, 600);
        }
    });

});
