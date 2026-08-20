import React, { useState } from "react";
import accordionData from "./data";

function Accordion() {
  const [selected, setSelected] = useState(null);

  const showAnswer = (id) => {
    setSelected(selected === id ? null : id);
  };

  return (
    <div>
      {accordionData.map((data) => (
        <div className="items" key={data.id}>
          <div onClick={() => showAnswer(data.id)}>
            <h3>{data.question}</h3>
            <span>{selected === data.id ? "−" : "+"}</span>
          </div>

          <div className="answer">
            {selected === data.id ? (
              <div>{data.answer}</div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Accordion;