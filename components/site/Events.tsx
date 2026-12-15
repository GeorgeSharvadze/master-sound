const EVENTS = ["ქორწილები", "კონცერტები", "კორპორატიული", "კონფერენციები", "წვეულებები", "ფესტივალები"];

export function Events() {
  return (
    <section style={{ borderTop: "1px solid #242424", borderBottom: "1px solid #242424" }}>
      <div className="wrap ev-wrap">
        <div className="head">
          <div className="eye">04 — Events</div>
          <h2>ვის ვემსახურებით</h2>
          <p className="lead">პატარა შეხვედრიდან დიდ კონცერტამდე — ტექნიკას სივრცესა და სტუმრების რაოდენობას ვუსადაგებთ.</p>
        </div>
        <div className="ev">
          {EVENTS.map((e) => (
            <div key={e}>{e}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
