// ==================== Upcoming events ====================
// Each show card needs a start time:  data-date="2026-11-25T20:00"  (Geneva time)
// - Cards are shown in date order.
// - A card disappears HOURS_VISIBLE_AFTER_START hours after it starts.
// - The next show gets the red border and is copied into the hero banner.
// Optional on a card: data-banner="Text for the banner" (otherwise the card title is used).
(function () {
  const HOURS_VISIBLE_AFTER_START = 3;

  function updateEvents() {
    const cards = Array.from(document.querySelectorAll('.show-card[data-date]'));
    if (!cards.length) return;
    const container = cards[0].parentElement;
    const now = new Date();

    const upcoming = cards
      .filter(card => {
        const end = new Date(card.dataset.date);
        end.setHours(end.getHours() + HOURS_VISIBLE_AFTER_START);
        if (isNaN(end) || end < now) { card.remove(); return false; }
        return true;
      })
      .sort((a, b) => new Date(a.dataset.date) - new Date(b.dataset.date));

    upcoming.forEach(card => container.appendChild(card));

    const when = document.getElementById('next-show-when');
    const title = document.getElementById('next-show-title');
    const next = upcoming[0];

    if (!next) {
      container.innerHTML =
        '<p class="text-center text-gray-600">New dates coming soon. Follow us on ' +
        '<a href="https://instagram.com/the_murderet_geneva" class="font-semibold hover:text-red-600">Instagram</a> ' +
        'to hear about the next show.</p>';
      if (when) when.textContent = 'Next show';
      if (title) title.textContent = 'New dates coming soon';
      return;
    }

    next.classList.add('border-2', 'border-red-500');

    const date = new Date(next.dataset.date)
      .toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); // "Nov 25"
    const venue = next.querySelector('p');                              // first line of the card
    const heading = next.querySelector('h4');
    if (when) when.textContent = date + (venue ? ' · ' + venue.textContent.trim() : '');
    if (title) title.textContent = next.dataset.banner || (heading ? heading.textContent.trim() : '');
  }

  document.addEventListener('DOMContentLoaded', updateEvents);
})();
