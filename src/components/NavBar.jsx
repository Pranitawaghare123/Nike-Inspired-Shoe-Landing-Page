import React from 'react'

function NavBar() {
  return (
    <div>
         <nav>
              <div
                className="navbar"
                style={{
                  padding: "20px 40px",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <img
                  src="https://purepng.com/public/uploads/large/purepng.com-nike-logologobrand-logoiconslogos-2515199407298sbym.png"
                  alt="nikeIcon"
                  height={50}
                />
                <div>
                  <ul
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      listStyle: "none",
                      gap: "10px",
                      fontSize: "20px",
                      fontWeight: "bold",
                      textTransform: "uppercase",
                    }}
                  >
                    <li>Menu</li>
                    <li>Location</li>
                    <li>About</li>
                    <li>Contact</li>
                  </ul>
                </div>
                <div>
                  <button
                    style={{
                      padding: "8px 40px",
                      backgroundColor: "rgb(181, 20, 20)",
                      color: "white",
                      fontWeight: "bold",
                      outline: "none",
                      border: "none",
                      borderRadius: "10px",
                    }}
                  >
                    Login
                  </button>
                </div>
              </div>
            </nav>
    </div>
  )
}

export default NavBar
