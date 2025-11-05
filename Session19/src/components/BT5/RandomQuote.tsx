import { useState } from "react";

const quotes = [
  "Học, học nữa, học mãi.",
  "Thất bại là mẹ thành công.",
  "Không gì là không thể.",
  "Kiến tha lâu đầy tổ.",
  "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
];

const RandomQuote = () => {
  const [quote, setQuote] = useState(quotes[0]);

  const getNewQuote = () => {
    let newQuote = quote;
    while (newQuote === quote) {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      newQuote = quotes[randomIndex];
    }
    setQuote(newQuote);
  };

  return (
    <div className="quote-box">
      <h3>💭 Câu nói truyền cảm hứng hôm nay:</h3>
      <blockquote>{quote}</blockquote>
      <button onClick={getNewQuote}>Lấy câu nói mới</button>
    </div>
  );
};

export default RandomQuote;
