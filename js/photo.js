/* Profile photo with fallback */

const me = $("me");
me.onload = () => (me.hidden = false);
me.onerror = () => {
  if (!me.dataset.f) {
    me.dataset.f = 1;
    me.src = "https://github.com/Nainshi81.png";
  }
};
me.src = "profile.jpg";
