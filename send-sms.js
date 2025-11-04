import fetch from "node-fetch";

export async function handler(event) {
  try {
    const { number, message } = JSON.parse(event.body || "{}");

    if (!number || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, error: "number and message required" }),
      };
    }

    const apiKey = process.env.SMS_API_KEY;
    const apiUrl = process.env.SMS_PROVIDER_URL || "https://api.sms.net.bd/sendsms";

    const params = new URLSearchParams();
    params.append("api_key", apiKey);
    params.append("to", number);
    params.append("msg", message);

    const resp = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    const contentType = resp.headers.get("content-type") || "";
    let data;
    if (contentType.includes("application/json")) {
      data = await resp.json();
    } else {
      data = await resp.text();
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, providerResponse: data }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error: err.message }),
    };
  }
}