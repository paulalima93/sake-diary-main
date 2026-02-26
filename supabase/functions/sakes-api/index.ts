const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function mongoRequest(action: string, body: Record<string, unknown>) {
  const apiUrl = Deno.env.get("MONGODB_DATA_API_URL");
  const apiKey = Deno.env.get("MONGODB_DATA_API_KEY");
  if (!apiUrl) throw new Error("MONGODB_DATA_API_URL is not configured");
  if (!apiKey) throw new Error("MONGODB_DATA_API_KEY is not configured");

  const res = await fetch(`${apiUrl}/action/${action}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      dataSource: "Cluster0",
      database: "sake_registry",
      collection: "sakes",
      ...body,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`MongoDB Data API [${res.status}]: ${err}`);
  }

  return res.json();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    // GET — list all
    if (req.method === "GET") {
      const result = await mongoRequest("find", {
        sort: { created_at: -1 },
      });
      const docs = (result.documents || []).map((d: Record<string, unknown>) => ({
        id: (d._id as string) || "",
        tipo: d.tipo,
        marca: d.marca,
        regiao: d.regiao,
        teor_alcoolico: d.teor_alcoolico,
        created_at: d.created_at,
      }));
      return json(docs);
    }

    // POST — create
    if (req.method === "POST") {
      const body = await req.json();
      const doc = {
        tipo: body.tipo,
        marca: body.marca,
        regiao: body.regiao,
        teor_alcoolico: body.teor_alcoolico,
        created_at: new Date().toISOString(),
      };
      const result = await mongoRequest("insertOne", { document: doc });
      return json({ id: result.insertedId, ...doc }, 201);
    }

    // PUT — update
    if (req.method === "PUT") {
      if (!id) return json({ error: "id is required" }, 400);
      const body = await req.json();
      await mongoRequest("updateOne", {
        filter: { _id: { $oid: id } },
        update: {
          $set: {
            tipo: body.tipo,
            marca: body.marca,
            regiao: body.regiao,
            teor_alcoolico: body.teor_alcoolico,
          },
        },
      });
      return json({ success: true });
    }

    // DELETE
    if (req.method === "DELETE") {
      if (!id) return json({ error: "id is required" }, 400);
      await mongoRequest("deleteOne", {
        filter: { _id: { $oid: id } },
      });
      return json({ success: true });
    }

    return json({ error: "Method not allowed" }, 405);
  } catch (error) {
    console.error("sakes-api error:", error);
    const msg = error instanceof Error ? error.message : "Unknown error";
    return json({ error: msg }, 500);
  }
});
