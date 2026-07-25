import Nav from "./Nav";
import ClearanceBar from "./ClearanceBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[rgba(7,8,10,0.85)] backdrop-blur">
      <Nav />
      <ClearanceBar />
    </header>
  );
}
