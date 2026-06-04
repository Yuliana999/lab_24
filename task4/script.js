$(document).ready(function() {
    $('input[type="checkbox"]').change(function() {
        // рахуємо скільки чекбоксів зараз відмічено
        var checkedCount = $('input[type="checkbox"]:checked').length;

        // оновлюємо лічильник на сторінці
        $('#count').text(checkedCount);

        // якщо відмічено 3 чекбокси - всі робимо неактивними
        if (checkedCount >= 3) {
            $('input[type="checkbox"]').prop('disabled', true);
        }
    });
});
