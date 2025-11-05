import { useRef } from "react";

const ScrollToSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Nút ở đầu trang */}
      <div className="scroll-header">
        <h2>🧭 Cuộn tới nội dung</h2>
        <button onClick={handleScroll}>Đi tới phần nội dung</button>
      </div>

      {/* Nội dung giả lập để trang dài hơn */}
      <div className="filler">
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Thêm nhiều đoạn văn hoặc box để trang dài ra.</p>
        <p>Cuộn trang sẽ mượt hơn khi có nhiều nội dung.</p>
      </div>

      {/* Phần mục tiêu */}
      <div ref={sectionRef} className="target-section">
        <h3>🎯 Đây là phần nội dung mục tiêu</h3>
        <p>Bạn vừa cuộn tới đây bằng nút ở trên!</p>
      </div>
    </div>
  );
};

export default ScrollToSection;
