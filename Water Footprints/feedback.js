const stars = document.querySelectorAll('#stars span');
const ratingText = document.getElementById('rating-text');
let selectedRating = 0;

stars.forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = star.getAttribute('data-value');

    stars.forEach(s => s.classList.remove('selected'));
    for (let i = 0; i < selectedRating; i++) {
      stars[i].classList.add('selected');
    }

    ratingText.textContent = `You rated us ${selectedRating} star(s) ⭐`;
  });
});

document.getElementById('feedbackForm').addEventListener('submit', function(e) {
  e.preventDefault();

  if (selectedRating === 0) {
    ratingText.textContent = "⚠️ Please select a rating before submitting!";
    ratingText.style.color = "red";
    return;
  }

  const formData = new FormData(this);
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  // Right now, just show confirmation message
  document.getElementById('responseMessage').textContent =
    `✅ Thank you ${name}! Your feedback and rating (${selectedRating} stars) has been recorded.`;

  this.reset();
  stars.forEach(s => s.classList.remove('selected'));
  selectedRating = 0;
  ratingText.textContent = "Select a rating";
  ratingText.style.color = "#555";
});
