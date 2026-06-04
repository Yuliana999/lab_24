$(document).ready(function() {
    // перебираємо всі посилання на сторінці
    $('a').each(function() {
        var href = $(this).attr('href');

        // перевіряємо чи href починається з https://
        if (href && href.startsWith('https://')) {
            $(this).attr('target', '_blank');
        }
    });
});
