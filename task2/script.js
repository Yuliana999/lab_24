$(document).ready(function() {
    // знаходимо всі h2 з класом head і ставимо зелений фон
    var headElements = $('h2.head');
    headElements.css('background-color', 'green');

    // серед знайдених h2.head шукаємо елементи з класом inner
    // і ставимо їм розмір шрифту 35px
    headElements.find('.inner').css('font-size', '35px');
});
