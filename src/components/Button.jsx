
const Button = ({ name, isBeam = false, containerClass, onClick, ...props }) => {
  return (
    <button className={`btn ${containerClass}`} onClick={onClick} {...props}>
      {isBeam && (
        <span className="relative flex h-3 w-3">
          <span className="btn-ping"></span>
          <span className="btn-ping_dot"></span>
        </span>
      )}
      {name}
    </button>
  );
};

export default Button;