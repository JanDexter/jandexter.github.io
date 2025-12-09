const SCROLL_OFFSET = 110;

export const scrollToSection = (targetId) => {
  const element = document.getElementById(targetId);
  if (!element) return;

  const elementPosition = element.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = Math.max(elementPosition - SCROLL_OFFSET, 0);

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
};
