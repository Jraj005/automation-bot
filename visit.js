import puppeteer from "puppeteer";

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-userns"],
  });

  const page = await browser.newPage();

  await page.goto("https://brieflly.streamlit.app/", {
    waitUntil: "networkidle0",
  });

  console.log("Visited website at:", new Date());

  await browser.close();
})();
