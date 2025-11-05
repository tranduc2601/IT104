const NotFound = () => {
  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100vh", 
      flexDirection: "column" 
    }}>
      <h1 style={{ fontSize: "80px", marginBottom: "10px" }}>404</h1>
      <p style={{ fontSize: "24px" }}>Not Found</p>
    </div>
  );
};

export default NotFound;
