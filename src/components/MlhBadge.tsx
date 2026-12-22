import { MLH_BADGE_IMAGE, MLH_BADGE_URL } from "@/data/links";

// Sizing and position are MLH's official embed styles; don't shrink them.
// Navbar reserves room for this on the right-hand side.
const MlhBadge = () => {
  return (
    <a
      id="mlh-trust-badge"
      href={MLH_BADGE_URL}
      target="_blank"
      rel="noopener"
      style={{
        display: "block",
        maxWidth: 100,
        minWidth: 60,
        position: "fixed",
        right: 50,
        top: 0,
        width: "10%",
        zIndex: 10000,
      }}
    >
      <img
        src={MLH_BADGE_IMAGE}
        alt="Major League Hacking 2027 Hackathon Season"
        style={{ width: "100%" }}
      />
    </a>
  );
};

export default MlhBadge;
