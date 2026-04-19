import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");

  const fetchData = () => {
    setLoading(true);
    axios.get("https://dummyjson.com/posts")
      .then((res) => {
        setPosts(res.data.posts);
        setFiltered(res.data.posts);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFilter = (e) => {
    const value = e.target.value;
    setCategory(value);

    if (value === "") {
      setFiltered(posts);
    } else {
      setFiltered(posts.filter(p => p.userId.toString() === value));
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>Fake API Posts</h2>

      <select onChange={handleFilter}>
        <option value="">All</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      <button onClick={fetchData}>Refresh</button>

      {filtered.map(post => (
        <div key={post.id} className="card">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;