import { GAME_SUBTITLE } from "../config/caseFile";

export default function FoulPlayLogo() {
  return (
    <h1 className="foul-play-logo" aria-label={`Foul Play ${GAME_SUBTITLE}`}>
      <span className="logo-title">
        FO<span className="letter-u">U</span>L PLAY
      </span>
      <span className="logo-subtitle">{GAME_SUBTITLE}</span>
    </h1>
  );
}
