const token = "ghp_FAKE1234567890abcdefghijklmnopqrstuv";

fetch("https://api.github.com/user", {
    headers: { Authorization: `token ${token}` }
});
