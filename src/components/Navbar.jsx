import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz3hW6aw_rWIoKnFIpLnXSqBE8Q4Mxme0PpQ&s" 
          alt="Amazon Logo"
          className="logo-image"
        />
      </div>

      <div className="navbar-search">
        <input type="text" placeholder="Search Amazon" />
        <button>Search</button>
      </div>

      <div className="navbar-right">
        <div className="nav-item">
          <span className="nav-line1">Hello, Sign in</span>
          <span className="nav-line2">Account & Lists</span>
        </div>

        <div className="nav-item">
          <span className="nav-line1">Returns</span>
          <span className="nav-line2">& Orders</span>
        </div>

        <div className="nav-item cart">
          <span className="nav-line2">Cart</span>
          <span className="cart-count">0</span>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
