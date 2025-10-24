function handleSearch() {
  const query = document.getElementById("searchInput").value.trim();
  if (query) {
    alert("You searched for: " + query);
  } else {
    alert("Please enter a search query.");
  }
}
