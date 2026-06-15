$(document).ready(function () {

    $(".star i").click(function () {

        let rating = $(this).data("value");

        let row = $(this).closest("tr");

        row.find(".star i").css("color", "#8d8d8d");

        row.find(".star i").each(function () {
            if ($(this).data("value") <= rating) {
                $(this).css("color", "orange");
            }
        });

        row.find(".rating").text(rating + "/5");

    });

});