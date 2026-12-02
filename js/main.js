
/* ==================================
   SNOW ANIMATION
================================== */

(() => {
  const canvas = document.getElementById("stars");

  // Stop if this page doesn't contain the snow canvas.
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const snowflakes = [];
  const count = 50;

  // Resize canvas to match browser window.
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  // Create an individual snowflake.
  function createSnowflake() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.2 + 0.5,
      speed: Math.random() * 0.2 + 0.2,
      drift: Math.random() * 0.6 - 0.3,
      opacity: Math.random() * 0.6 + 0.3
    };
  }

  // Initialize all snowflakes.
  function initSnow() {
    snowflakes.length = 0;

    for (let i = 0; i < count; i++) {
      snowflakes.push(createSnowflake());
    }
  }

  // Animate the snowflakes.
  function animateSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    snowflakes.forEach(snow => {
      ctx.beginPath();

      ctx.arc(
        snow.x,
        snow.y,
        snow.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = `rgba(255, 255, 255, ${snow.opacity})`;
      ctx.fill();

      snow.y += snow.speed;
      snow.x += snow.drift;

      // Reset snowflake when it reaches the bottom.
      if (snow.y > canvas.height + snow.radius) {
        snow.y = -snow.radius;
        snow.x = Math.random() * canvas.width;
      }

      // Keep snowflakes inside horizontal boundaries.
      if (snow.x < 0) snow.x = canvas.width;
      if (snow.x > canvas.width) snow.x = 0;
    });

    requestAnimationFrame(animateSnow);
  }

  // Update canvas when browser is resized.
  window.addEventListener("resize", () => {
    resize();
    initSnow();
  });

  // Start animation.
  resize();
  initSnow();
  animateSnow();

})();
