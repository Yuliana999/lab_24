$(document).ready(function() {
    // знаходимо всі div, які йдуть відразу після h3
    $('h3 + div').each(function() {
        var div = $(this);
        // отримуємо h3, що стоїть перед цим div
        var prevH3 = div.prev('h3');
        // переміщуємо div перед h3 (вставляємо div до h3)
        div.insertBefore(prevH3);
    });
});
