/** A link to another website. It opens in a new tab, and says so. */
export default function OutsideLink({ children, ...rest }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="only-for-screen-readers"> (opens in a new tab)</span>
    </a>
  );
}
