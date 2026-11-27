function myFunction() {
    var element = document.querySelector('.body-google-home');
    element.classList.toggle("dark-mode")

    const theme = element.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
}

document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.querySelector('.body-google-home').classList.add("dark-mode");
    }
});