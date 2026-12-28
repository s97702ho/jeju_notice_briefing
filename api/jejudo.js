module.exports = async function handler(req, res) {
  const { type = "gosi", page = "1", seq = "" } = req.query;

  let targetUrl = "";
  let contentType = "text/html; charset=utf-8";

  if (type === "gosi") {
    targetUrl = `https://www.jeju.go.kr/tool/sido/api.jsp?act=index&page=${encodeURIComponent(page)}`;
    contentType = "application/json; charset=utf-8";
  } else if (type === "dobo") {
    targetUrl = seq
      ? `https://www.jeju.go.kr/news/online/list/2014.htm?act=view&seq=${encodeURIComponent(seq)}`
      : "https://www.jeju.go.kr/news/online/list/2014.htm";
  } else {
    return res.status(400).json({ error: "Invalid type" });
  }

  try {
    const response = await fetch(targetUrl, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
        "Accept": "text/html,application/json,*/*;q=0.8",
        "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7",
        "Referer": "https://www.jeju.go.kr/news/gosi/law.htm"
      }
    });

    const text = await response.text();
    res.setHeader("Content-Type", contentType);
    res.status(response.status).send(text);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
};
