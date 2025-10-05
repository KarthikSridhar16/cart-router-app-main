import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ count = 0, onOpenCart }) {
  const nav = useNavigate();
  return (
    <nav className="flex items-center gap-3">
      <Link className="btn" to="/">Home</Link>
      <button className="btn" onClick={onOpenCart}>
        Cart <span className="badge">{count}</span>
      </button>
    </nav>
  );
}
