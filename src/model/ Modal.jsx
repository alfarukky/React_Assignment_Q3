export default function Modal({ onClose }) {
  return (
    <div>
      <p>This is a modal</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}
