import coffeeDrawing from "./drawings/coffee.svg";
import HandUnderline from "./HandUnderline.jsx";
import { Link } from "./router.jsx";

export default function LandingPage() {
  return (
    <div className="landing">
      <h1>
        My Sri Lanka Cafe <HandUnderline>Diary</HandUnderline>
      </h1>
      {/* Empty alt: the drawing is decoration, so screen readers skip it. */}
      <img src={coffeeDrawing} alt="" width="1024" height="768" />
      <Link to="/explore" className="button">
        Explore
      </Link>
    </div>
  );
}
