const Login = () => {
  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100vh" 
    }}>
      <form 
        style={{ 
          display: "flex", 
          flexDirection: "column", 
          width: "300px", 
          padding: "20px", 
          border: "1px solid #ccc", 
          borderRadius: "10px", 
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)" 
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login account</h2>

        <label>Email</label>
        <input type="email" placeholder="name@company.com" style={{ marginBottom: "15px", padding: "8px" }} />

        <label>Password</label>
        <input type="password" placeholder="••••••••" style={{ marginBottom: "20px", padding: "8px" }} />

        <button type="submit" style={{ padding: "10px", backgroundColor: "#2563eb", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          Login an account
        </button>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          Already have an account? <a href="#">Register here</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
