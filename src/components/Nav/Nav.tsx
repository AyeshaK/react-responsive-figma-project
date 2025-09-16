import "./Nav.css";

const Nav = () => {
  return (
    <nav className="nav">
      <a href="#" className="logo">
        Sound<span className="red">DZign</span>
      </a>
      <ul>
        <li>
          <a>About</a>
        </li>
        <li>
          <a>Course details</a>
        </li>
        <li>
          <a>Blog</a>
        </li>
        <li>
          <a>Testimonials</a>
        </li>
      </ul>
    </nav>
  );
};
export default Nav;
