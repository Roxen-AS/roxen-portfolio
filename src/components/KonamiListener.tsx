import { useGame } from "../game/GameContext";
import { useKonamiCode } from "../game/useKonamiCode";

export default function KonamiListener() {
  const { unlock } = useGame();
  useKonamiCode(() => unlock("konami"));
  return null;
}
