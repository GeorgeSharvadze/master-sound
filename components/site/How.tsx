const EVENTS = ["ქორწილები", "კონცერტები", "კორპორატიული", "კონფერენციები", "წვეულებები", "ფესტივალები"];

const STEPS = [
  ["01", "მოთხოვნა", "გვიგზავნით თარიღს, ადგილს და სტუმრების რაოდენობას."],
  ["02", "შეთავაზება", "ვარჩევთ ტექნიკას, ვამზადებთ სცენის სქემას და ფასს."],
  ["03", "მონტაჟი", "ჩამოვიტანთ, ავაწყობთ, გავმართავთ ხმას და შუქს."],
  ["04", "ღონისძიება", "ინჟინერი ადგილზეა ბოლომდე, შემდეგ ყველაფერს ვშლით."],
];

export function How() {
  return (
    <section className="light" id="how">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>ვის ვემსახურებით</h2>
          </div>
        </div>
        <div className="ev">
          {EVENTS.map((e) => (
            <span key={e}>{e}</span>
          ))}
        </div>
        <h2 style={{ marginTop: "clamp(64px,8vw,96px)" }}>როგორ ვმუშაობთ</h2>
        <div className="steps">
          {STEPS.map(([n, t, d]) => (
            <div key={n}>
              <i />
              <b>{n}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
