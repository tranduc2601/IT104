import React from "react";

interface ColorBoxProps {
    color: string;
}

const ColorBox: React.FC<ColorBoxProps> = ({ color }) => {
    return (
        <div style={{textAlign: "center", marginTop: "20px"}}>
            <div style={{
          width: "200px",
          height: "200px",
          backgroundColor: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: "bold",
        }}>
            Box
            </div>
            <p style={{
          border: "1px solid gray",
          display: "inline-block",
          padding: "5px 10px",
          marginTop: "10px",
        }}>
            {color}
        </p>
        </div>
    );
};

export default ColorBox;