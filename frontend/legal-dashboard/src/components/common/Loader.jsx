import { LoaderCircle } from "lucide-react";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="loader-container">
      <LoaderCircle className="loader-icon" size={28} />
      <span>{text}</span>
    </div>
  );
}