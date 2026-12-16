export function stickyContactLinks(pathname: string | null) {
  const phone = pathname === "/campuses/sia" ? "917413012351" : "919587772837";

  return {
    call: `tel:+${phone}`,
    whatsapp: `https://wa.me/${phone}`,
  };
}
