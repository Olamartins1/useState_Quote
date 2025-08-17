import React, { useEffect, useState } from "react";
import "./Quote.css";
const Quote = () => {
  const [count, setCount] = useState(0);
  const [quote, setQuote] = useState([
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Do something today that your future self will thank you for.",
    "Dream big and dare to fail.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Don’t watch the clock; do what it does. Keep going.",
  ]);

  // const [showQuote, setshowQuote] = useState(true);
  const AddNum = () => {
    if (count === quote.length) {
      setCount(quote.length);
    } else {
      setCount(count + 1);
    }
  };
  // const showMyquote = () => {
  //   setshowQuote(showQuote);
  // };

  useEffect(() => {
    AddNum();
  }, [0]);

  return (
    <section
      style={{
        width: "100%",
        height: "100vh",
        backgroundColor: "grey",

        margin: "auto",
      }}
    >
      <h2
        style={{
          fontSize: "20px",
          fontFamily: "Arial",
          textAlign: "center",
          padding: "40px",
          width: "80%",
          margin: "auto",
          height: "50px",
          backgroundColor: "lightgrey",
          borderRadius: "10px",
        }}
      >
        Amazing Quotes
      </h2>
      <div
        style={{
          textAlign: "center",
          marginTop: "300px",
        }}
      >
        <h1
          style={{
            fontSize: "30px",
            fontFamily: "sans-serif",
            marginTop: "-50px",
          }}
        >
          {quote[count % quote.length]}
        </h1>
        <h1
          style={{
            fontSize: "20px",
            fontFamily: "sans-serif",
            borderRadius: "100%",
            width: "20px",
            height: "20px",
            padding: "20px",
            margin: "auto",
            color: "white",
            border: "10px solid black",
          }}
        >
          {count}
        </h1>
        <button
          style={{
            fontSize: "30px",
            borderRadius: "70px",
            width: "300px",
            height: "50px",
          }}
          onClick={AddNum}
        >
          Click Me for Quotes
        </button>
      </div>
    </section>
  );
};

export default Quote;
