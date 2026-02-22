  // Function to toggle the visibility of the paragraph
        function toggleParagraph() {
            var para = document.getElementById("para");
            if (para.style.display === "none") {
                para.style.display = "block";  // Show the paragraph
            } else {
                para.style.display = "none";  // Hide the paragraph
            }
        }