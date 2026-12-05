import React from 'react'
import AmzonIcon from "../assets/amzon-icon.png";
import FlipkartIcon from "../assets/flipkart-icon.png";
function Section1() {
  return (
     <div className="section1">
            <h1>YOUR FEET DESERVE THE BEST</h1>
            <p>
              your feet deserve the best and we're here to help you with our
              shoes your feet deserve the best and we're here to help you with
              our shoes
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <div
                className="buttons"
                style={{
                  display: "flex",
                  gap: "20px",
                }}
              >
                <button className="button-shop">Shop now</button>
                <button className="button-catogory">Category</button>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  color: "rgb(59, 58, 58)",
                }}
              >
                Also Available on
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "15px",
                }}
              >
                <img src={AmzonIcon} alt="AmzonIcon" />
                <img src={FlipkartIcon} alt="FlipkartIcon" />
              </div>
            </div>
          </div>
  )
}

export default Section1
