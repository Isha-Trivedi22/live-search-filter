const searchInput = document.getElementById("searchInput");
const items = document.querySelectorAll("#itemList li");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();
    let matchFound = false;

    items.forEach(function (item) {

        const itemText = item.textContent.toLowerCase();

        if (itemText.includes(searchText)) {
            item.style.display = "block";
            matchFound = true;
        } else {
            item.style.display = "none";
        }
    });

    if (matchFound) {
        noResults.style.display = "none";
    } else {
        noResults.style.display = "block";
    }
});