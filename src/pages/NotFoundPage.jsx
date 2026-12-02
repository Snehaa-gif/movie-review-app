import { Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage.jsx";

/** Shown for any URL that doesn't match a page */
function NotFoundPage() {
  return (
    <StatusMessage icon="🎬" title="Page not found">
      This page doesn't exist.{" "}
      <Link to="/" className="font-medium text-brand-400 hover:underline">Go back to browse</Link>
    </StatusMessage>
  );
}

export default NotFoundPage;
