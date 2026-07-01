import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./redux/counterslice";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>🚀</div>

        <h1 style={styles.title}>Redux Counter</h1>
        <p style={styles.subtitle}>Modern React + Redux Toolkit</p>

        <div style={styles.counterBox}>
          <span style={styles.count}>{count}</span>
        </div>

        <div style={styles.buttonRow}>
          <button
            style={{ ...styles.button, ...styles.decrement }}
            onClick={() => dispatch(decrement())}
          >
            ➖ Decrement
          </button>

          <button
            style={{ ...styles.button, ...styles.reset }}
            onClick={() => dispatch(reset())}
          >
            🔄 Reset
          </button>

          <button
            style={{ ...styles.button, ...styles.increment }}
            onClick={() => dispatch(increment())}
          >
            ➕ Increment
          </button>
        </div>

        <p style={styles.footer}>
          ⚡ Powered by React + Redux Toolkit
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#F4F7FC",
    fontFamily: "Poppins, sans-serif",
  },

  card: {
    width: "420px",
    padding: "40px",
    borderRadius: "20px",
    background: "#FFFFFF",
    boxShadow: "0 15px 35px rgba(37,99,235,0.15)",
    textAlign: "center",
    border: "1px solid #E5E7EB",
  },

  icon: {
    fontSize: "50px",
    marginBottom: "10px",
  },

  title: {
    margin: 0,
    fontSize: "32px",
    fontWeight: "700",
    color: "#2563EB",
  },

  subtitle: {
    color: "#6B7280",
    marginBottom: "30px",
    fontSize: "15px",
  },

  counterBox: {
    width: "160px",
    height: "160px",
    margin: "25px auto",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#2563EB",
    boxShadow: "0 10px 25px rgba(37,99,235,.3)",
  },

  count: {
    fontSize: "60px",
    fontWeight: "700",
    color: "#fff",
  },

  buttonRow: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginTop: "30px",
  },

  button: {
    padding: "15px",
    border: "none",
    borderRadius: "10px",
    background: "#2563EB",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all .3s ease",
  },

  increment: {
    background: "#2563EB",
  },

  decrement: {
    background: "#2563EB",
  },

  reset: {
    background: "#2563EB",
  },

  footer: {
    marginTop: "25px",
    color: "#6B7280",
    fontSize: "14px",
  },
};

export default Counter;