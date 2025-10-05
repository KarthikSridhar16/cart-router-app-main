import { useNavigate } from "react-router-dom";

export default function CartPage({ items = [], onRemove, totalINR = 0 }) {
  const nav = useNavigate();

  return (
    <div className="min-h-[70vh] py-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-extrabold">Your Cart</h2>
        <button className="btn" onClick={() => nav(-1)}>← Back</button>
      </div>

      {items.length === 0 ? (
        <p className="muted text-center py-12">Your cart is empty. Add some items!</p>
      ) : (
        <div className="grid gap-4">
          {items.map(p => (
            <div key={p.id} className="modal-row">
              <img src={p.image} alt={p.title} />
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="muted mono">₹{Math.round(p.price * 83)}</div>
              </div>
              <button className="btn btn-danger" onClick={() => onRemove(p.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="flex justify-end items-center mt-8 border-t border-white/10 pt-4">
          <div className="font-extrabold mr-4">Total:</div>
          <div className="mono text-lg">₹{totalINR}</div>
        </div>
      )}
    </div>
  );
}
