import { useState, useEffect } from "react";

const GITHUB_USERNAME = "allwinranjithkumar";
const BASE = "https://api.github.com";

export function useGitHubProfile() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${BASE}/users/${GITHUB_USERNAME}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch((e) => { setError(e); setLoading(false); });
  }, []);

  return { data, loading, error };
}

export function useGitHubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${BASE}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`)
      .then((r) => r.json())
      .then((data) => {
        const filtered = Array.isArray(data)
          ? data
              .filter((r) => !r.fork)
              .sort((a, b) => (b.stargazers_count + b.forks_count) - (a.stargazers_count + a.forks_count))
          : [];
        setRepos(filtered);
        setLoading(false);
      })
      .catch((e) => { setError(e); setLoading(false); });
  }, []);

  return { repos, loading, error };
}
