// software-valorant — state dump (d72a-c29c65)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[d72a-c29c65]", list.join(", ")));
// cysu-bec9
