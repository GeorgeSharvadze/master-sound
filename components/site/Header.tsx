import { FaderIcon } from "./Logo";

export function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="#" aria-label="Master Sound — მთავარი">
          <FaderIcon />
          <span>MASTER<br />SOUND</span>
        </a>
        <nav aria-label="მთავარი მენიუ">
          <a href="#services">სერვისები</a>
          <a href="#sets">სეტები</a>
          <a href="#gear">ტექნიკა</a>
          <a href="#how">როგორ ვმუშაობთ</a>
          <a href="#faq">კითხვები</a>
          <a href="#contact">კონტაქტი</a>
        </nav>
        <a className="btn" href="#contact">შეკვეთა</a>
      </div>
    </header>
  );
}
