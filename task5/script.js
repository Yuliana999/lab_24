// функція для рендерингу карток товарів на сторінці за допомогою jQuery
function productRender(productsList) {
    var container = $('#product-list');

    // очищаємо контейнер перед рендерингом
    container.empty();

    // перебираємо масив товарів
    $.each(productsList, function(index, product) {
        // створюємо картку товару
        var card = $('<div>').addClass('product-card');

        var img = $('<img>').attr('src', product.image).attr('alt', product.name);

        var info = $('<div>').addClass('product-info');

        var category = $('<span>').addClass('product-category').text(product.category);
        var name = $('<h3>').addClass('product-name').text(product.name);
        var desc = $('<p>').addClass('product-desc').text(product.description);
        var price = $('<p>').addClass('product-price').text(product.price + ' грн');
        var btn = $('<button>').addClass('product-btn').text('Купити');

        // додаємо обробник кліку на кнопку
        btn.click(function() {
            alert('Товар "' + product.name + '" додано в кошик!');
        });

        // збираємо картку
        info.append(category, name, desc, price, btn);
        card.append(img, info);
        container.append(card);
    });
}

$(document).ready(function() {
    // викликаємо функцію з масивом товарів
    productRender(products);
});
