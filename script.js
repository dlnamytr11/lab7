// ===== Проверка загрузки jQuery =====
$(document).ready(function () {
    console.log("jQuery готов к работе!");
});

// ===============================================
// ЗАДАЧА A — ТАБЫ (jQuery)
// ===============================================
$(".tab-btn").click(function () {
    $(".tab-btn").removeClass("active");
    $(".tab-content").removeClass("active");

    $(this).addClass("active");

    const id = $(this).data("tab");
    $("#" + id).addClass("active");
});

// ===============================================
// ВАНИЛЬНАЯ ВЕРСИЯ табов (по ТЗ)
// ===============================================
document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("contextmenu", function (e) {
        e.preventDefault(); // демонстрация

        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".tab-content").forEach(b => b.classList.remove("active"));

        this.classList.add("active");
        document.getElementById(this.dataset.tab).classList.add("active");
    });
});

// ===============================================
// ЗАДАЧА B — ПЛАВНАЯ ПРОКРУТКА (jQuery)
// ===============================================
$("a[href^='#']").click(function (e) {
    e.preventDefault();
    const target = $(this).attr("href");
    $("html, body").animate({
        scrollTop: $(target).offset().top
    }, 500);
});

// ===============================================
// ВАНИЛЬНЫЙ scrollIntoView
// ===============================================
document.querySelectorAll("a[href^='#']").forEach(a => {
    a.addEventListener("contextmenu", function (e) {
        e.preventDefault();
        const id = this.getAttribute("href");
        document.querySelector(id).scrollIntoView({ behavior: "smooth" });
    });
});

// ===============================================
// ЗАДАЧА C — AJAX загрузка цитаты
// ===============================================
$("#loadQuote").click(function () {
    $.get("http://api.quotable.io/random", function (data) {
        $("#quoteBox p").text(data.content);
        $("#quoteBox cite").text(data.author);
    });
});

// ===== Задача C — AJAX на чистом JS (fetch) =====
document.getElementById("loadQuote").addEventListener("contextmenu", function (e) {
    e.preventDefault(); // специально — чтобы отличать два варианта

    fetch("http://api.quotable.io/random")
        .then(response => response.json())
        .then(data => {
            document.querySelector("#quoteBox p").textContent = data.content;
            document.querySelector("#quoteBox cite").textContent = data.author;
        })
        .catch(err => console.error("Ошибка загрузки:", err));
});


// ===============================================
// ЗАДАЧА D — jQuery UI
// ===============================================
$("#draggable").draggable();
$("#datepicker").datepicker();

// ===== Задача D — перетаскивание на чистом JavaScript =====
const dragEl = document.getElementById("draggable");

dragEl.addEventListener("contextmenu", e => e.preventDefault()); // чтобы не мешало ПКМ

let offsetX = 0;
let offsetY = 0;
let isDown = false;

dragEl.addEventListener("mousedown", function (e) {
    isDown = true;
    offsetX = e.clientX - dragEl.offsetLeft;
    offsetY = e.clientY - dragEl.offsetTop;
});

document.addEventListener("mouseup", function () {
    isDown = false;
});

document.addEventListener("mousemove", function (e) {
    if (!isDown) return;
    dragEl.style.position = "absolute";
    dragEl.style.left = (e.clientX - offsetX) + "px";
    dragEl.style.top = (e.clientY - offsetY) + "px";
});

// ===== Задача D — datepicker на чистом JS =====
const dateInput = document.getElementById("datepicker");

// по ПКМ — чтобы не конфликтовать с jQuery UI
dateInput.addEventListener("contextmenu", function (e) {
    e.preventDefault();

    // создаём элемент календаря
    const picker = document.createElement("input");
    picker.type = "date";

    picker.addEventListener("change", () => {
        dateInput.value = picker.value;
        picker.remove();
    });

    // позиционируем возле инпута
    picker.style.position = "absolute";
    const rect = dateInput.getBoundingClientRect();
    picker.style.left = rect.left + "px";
    picker.style.top = rect.bottom + "px";

    document.body.appendChild(picker);
    picker.focus();
});