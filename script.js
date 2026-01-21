// Animasi progress bar
const bars = document.querySelectorAll(".bar div");

bars.forEach(bar => {
  const value = bar.getAttribute("data-progress");
  setTimeout(() => {
    bar.style.width = value + "%";
  }, 500);
});

// Button interaction
document.getElementById("btnFollow").addEventListener("click", () => {
  alert("Terima kasih sudah mengikuti profil ini!");
});