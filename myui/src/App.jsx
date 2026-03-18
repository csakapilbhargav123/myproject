import React, { useState } from "react";

export default function App() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  const handleLike = () => {
    if (liked) {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }
    setLiked(!liked);
  };

  return (
    <>
      {/* STYLE */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body {
          background: linear-gradient(135deg, #667eea, #764ba2);
        }

        .container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .card {
          background: white;
          padding: 30px;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          width: 300px;
          transition: 0.3s;
        }

        .card:hover {
          transform: scale(1.05);
        }

        .like-btn {
          font-size: 50px;
          cursor: pointer;
          transition: 0.3s;
        }

        .liked {
          color: red;
          transform: scale(1.2);
        }

        .count {
          margin-top: 10px;
          font-size: 20px;
          font-weight: bold;
        }

        @media (max-width: 400px) {
          .card {
            width: 90%;
          }
        }
      `}</style>

      {/* UI */}
      <div className="container">
        <div className="card">
          <h2>Like Button ❤️</h2>

          <div
            className={`like-btn ${liked ? "liked" : ""}`}
            onClick={handleLike}
          >
            {liked ? "❤️" : "🤍"}
          </div>

          <div className="count">{count} Likes</div>
        </div>
      </div>
    </>
  );
}