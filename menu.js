const menuHTML = `
<aside class="sidebar">
    <div class="sidebar-header">
        <!-- Иконка бургер-меню рядом с названием -->
        <h2>Мой сайт</h2>
    </div>
    <nav class="sidebar-nav">
        <a href="index.html" class="nav-item"><span class="menu-icon">&#8962;</span> Главная</a>
        
        <a href="page2.html" class="nav-item"><span class="menu-icon">&#9783;</span> Таблицы</a>
        
        <a href="page3.html" class="nav-item"><span class="menu-icon">&#9745;</span> Элементы</a>
        
        <a href="page4.html" class="nav-item"><span class="menu-icon">&#9998;</span> Анкета</a>
        
        <a href="page5.html" class="nav-item"><span class="menu-icon">&#10022;</span> Стили</a>
        
        <a href="page6.html" class="nav-item"><span class="menu-icon">&#9881;</span> Практика №5</a>
        
        <a href="page7.html" class="nav-item"><span class="menu-icon">&#9874;</span> практика №9</a>
        
        <a href="page8.html" class="nav-item"><span class="menu-icon">&#9874;</span> практика №9 последнее задание</a>
        
        <a href="page9.html" class="nav-item"><span class="menu-icon">&#9874;</span> Аудио и видео</a>
        
        <a href="page10.html" class="nav-item"><span class="menu-icon">&#9874;</span>задание 10</a>
        
        <a href="page11.html" class="nav-item"><span class="menu-icon">&#9874;</span>карта и прямоугольник</a>
        
        <a href="page12.html" class="nav-item"><span class="menu-icon">&#9874;</span>картинки и анимация(02.11.26)</a>
        
        <a href="page13.html" class="nav-item"><span class="menu-icon">&#9874;</span>квадрат из клеток(9.11.26)</a>
        
        <a href="page14.html" class="nav-item"><span class="menu-icon">&#9874;</span>списки и простые числа(16.11.26)</a>
        
        <a href="page15.html" class="nav-item"><span class="menu-icon">&#9874;</span>светофор(23.11.26)</a>
        
        <a href="page16.html" class="nav-item"><span class="menu-icon">&#9874;</span>заказ(30.11.26)</a>
        
        <a href="page17.html" class="nav-item"><span class="menu-icon">&#9874;</span>тест по информатике(07.12.26)</a>
        
        <a href="page18.html" class="nav-item"><span class="menu-icon">&#9874;</span>слайд-шоу(07.12.26)</a>
        
        <a href="page19.html" class="nav-item"><span class="menu-icon">&#9874;</span>форма с валидацией(14.12.26)</a>
        
        <a href="page20.html" class="nav-item"><span class="menu-icon">&#9874;</span>картинки 4*3(14.12.26)</a>
    </nav>
</aside>
`;


document.addEventListener('DOMContentLoaded', () => {

    document.body.insertAdjacentHTML('afterbegin', menuHTML);


    let currentPath = window.location.pathname.split('/').pop();
    

    if (currentPath === '') {
        currentPath = 'index.html';
    }


    const navItems = document.querySelectorAll('.nav-item');


    navItems.forEach(item => {
        const itemHref = item.getAttribute('href');
        if (itemHref === currentPath) {
            item.classList.add('active');
        }
    });
});