import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const INDEXNOW_KEY = "a1b2c3d4e5f6789012345678abcdef01";
const HOST = "www.giovannibrees.com";
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { urls } = await req.json();

    if (!urls || !Array.isArray(urls) || urls.length === 0) {
      return new Response(
        JSON.stringify({ error: "Please provide an array of URLs to submit" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate URLs are from the correct host
    const validUrls = urls.filter((url: string) => {
      try {
        const parsed = new URL(url);
        return parsed.hostname === HOST || parsed.hostname === HOST.replace("www.", "");
      } catch {
        return false;
      }
    });

    if (validUrls.length === 0) {
      return new Response(
        JSON.stringify({ error: "No valid URLs from the allowed host" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: validUrls,
    };

    // Submit to IndexNow (Bing endpoint - also notifies Yandex, Seznam, Naver)
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    const statusCode = response.status;
    let message = "";

    switch (statusCode) {
      case 200:
        message = "URLs submitted successfully";
        break;
      case 202:
        message = "URLs accepted, pending processing";
        break;
      case 400:
        message = "Invalid request format";
        break;
      case 403:
        message = "Key not valid or not matching key file";
        break;
      case 422:
        message = "URLs don't belong to the host";
        break;
      case 429:
        message = "Too many requests, try again later";
        break;
      default:
        message = `Unexpected response: ${statusCode}`;
    }

    return new Response(
      JSON.stringify({
        success: statusCode === 200 || statusCode === 202,
        statusCode,
        message,
        submittedUrls: validUrls,
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  } catch (error) {
    console.error("IndexNow submission error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to submit to IndexNow", details: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
