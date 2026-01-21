import axios from "axios";
import * as cheerio from "cheerio";
import { NextResponse } from "next/server";

let cachedData = null;
let lastFetchTime = 0;
const CACHE_DURATION = 300000; 

export async function GET() {
  const now = Date.now();

  if (cachedData && (now - lastFetchTime < CACHE_DURATION)) {
    return NextResponse.json({ ...cachedData, source: "cache" });
  }

  try {
    const response = await axios.get("https://cbl.gov.ly/currency-exchange-rates/", {
      headers: { 
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5'
      },
      timeout: 20000,
      validateStatus: (status) => status >= 200 && status < 300
    });

    const $ = cheerio.load(response.data);
    const rates = { USD: "0.0000", EUR: "0.0000" };

    const parseValue = (text) => {
      const cleaned = text.replace(/[\u0600-\u06FF,]/g, '').trim();
      const matches = cleaned.match(/\d+\.\d+/);
      return matches ? matches[0] : null;
    };

    $("table tr").each((_, row) => {
      const rowText = $(row).text();
      const cells = $(row).find("td");
      
      if (rowText.includes("الدولار الأمريكي")) {
        const val = parseValue(cells.text());
        if (val) rates.USD = val;
      } else if (rowText.includes("اليورو")) {
        const val = parseValue(cells.text());
        if (val) rates.EUR = val;
      }
    });

    if (rates.USD === "0.0000" && cachedData) {
        return NextResponse.json({ ...cachedData, source: "fallback_integrity" });
    }

    const payload = {
      status: "success",
      base: "LYD",
      rates,
      timestamp: now,
      last_update: new Date(now).toLocaleString("en-GB", {
        timeZone: "Africa/Tripoli",
        dateStyle: "medium",
        timeStyle: "medium"
      }),
      next_update: now + CACHE_DURATION
    };

    cachedData = payload;
    lastFetchTime = now;

    return NextResponse.json({ ...payload, source: "network" });

  } catch (error) {
    if (cachedData) {
      return NextResponse.json({ 
        ...cachedData, 
        source: "stale_on_error",
        error_context: error.message 
      });
    }

    return NextResponse.json(
      { status: "error", message: "Service Unavailable", detail: error.message },
      { status: 503 }
    );
  }
}