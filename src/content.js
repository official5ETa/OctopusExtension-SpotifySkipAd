if (window.location.hostname !== 'open.spotify.com') {
  console.log('[SpotifySkipAd] Not on open.spotify.com → Extension inactive');
}
else {
  console.log('[SpotifySkipAd] Extension loaded on Spotify');

  function checkForAd() {
    const widget = document.querySelector('[data-testid="now-playing-widget"]');
    if (widget && widget.innerText.includes('Werbung')) {
      console.log('[SpotifySkipAd] Ad detected → Reloading page');
      location.reload();
    }
  }

  const observer = new MutationObserver(checkForAd);
  observer.observe(document.body, { childList: true, subtree: true });

  document.addEventListener('DOMContentLoaded', () => {
    console.log('[SpotifySkipAd] DOM ready – Starting auto-play interval');

    const interval = setInterval(() => {
      const pauseButton = document.querySelector('[data-testid="control-button-playpause"]');
      if (pauseButton && !pauseButton.disabled && pauseButton.getAttribute('aria-label') === 'Pause') {
        console.log('[SpotifySkipAd] Playback active → Stopping auto-play');
        clearInterval(interval);
        return;
      }

      const playButton = document.querySelector('[data-testid="action-bar-row"] [data-testid="play-button"]');
      if (playButton) {
        console.log('[SpotifySkipAd] Play button found → Clicking');
        playButton.click();
      }
    }, 2000);
  });
}